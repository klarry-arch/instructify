const { onRequest } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');

admin.initializeApp();
const db = admin.firestore();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

/**
 * Helper: Obtain Safaricom M-Pesa Daraja OAuth token
 */
async function getDarajaToken() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  const baseUrl =
    process.env.MPESA_ENV === 'production'
      ? 'https://api.safaricom.co.ke'
      : 'https://sandbox.safaricom.co.ke';

  if (!key || !secret) {
    throw new Error('M-Pesa Daraja credentials are not configured on the server.');
  }

  const auth = Buffer.from(`${key}:${secret}`).toString('base64');
  const res = await fetch(`${baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error('Failed to authenticate with Safaricom Daraja API.');
  }
  return { token: data.access_token, baseUrl };
}

/**
 * POST /payments/initiate
 * Initiates a real M-Pesa STK Push and creates a PENDING payment record.
 * NEVER unlocks a course on initiation — course access unlocks ONLY in /payments/mpesa-callback.
 */
app.post('/payments/initiate', async (req, res) => {
  try {
    const { userId, courseId, method, phoneOrCard } = req.body || {};
    if (!userId || !courseId || !method) {
      return res.status(400).json({ ok: false, message: 'Missing required payment fields.' });
    }

    const courseSnap = await db.collection('courses').doc(courseId).get();
    if (!courseSnap.exists) {
      return res.status(404).json({ ok: false, message: 'Course not found.' });
    }
    const course = courseSnap.data();

    // Prevent duplicate enrolments
    const existingEnr = await db
      .collection('enrolments')
      .where('userId', '==', userId)
      .where('courseId', '==', courseId)
      .limit(1)
      .get();
    if (!existingEnr.empty) {
      return res.status(409).json({ ok: false, message: 'Learner is already enrolled in this course.' });
    }

    if (method === 'mpesa-stk') {
      const normalizedPhone = String(phoneOrCard || '')
        .replace(/^\+/, '')
        .replace(/^0/, '254');

      const { token, baseUrl } = await getDarajaToken();
      const shortCode = process.env.MPESA_SHORTCODE;
      const passkey = process.env.MPESA_PASSKEY;
      const callbackUrl = process.env.MPESA_CALLBACK_URL;
      const timestamp = new Date()
        .toISOString()
        .replace(/[-:TZ.]/g, '')
        .slice(0, 14);
      const password = Buffer.from(`${shortCode}${passkey}${timestamp}`).toString('base64');

      const stkRes = await fetch(`${baseUrl}/mpesa/stkpush/v1/processrequest`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          BusinessShortCode: shortCode,
          Password: password,
          Timestamp: timestamp,
          TransactionType: 'CustomerPayBillOnline',
          Amount: course.priceKes,
          PartyA: normalizedPhone,
          PartyB: shortCode,
          PhoneNumber: normalizedPhone,
          CallBackURL: callbackUrl,
          AccountReference: `INS-${courseId.slice(0, 8)}`,
          TransactionDesc: `Instructify CPD: ${course.title}`.slice(0, 40),
        }),
      });
      const stkData = await stkRes.json();

      const txRef = db.collection('payments').doc();
      await txRef.set({
        userId,
        courseId,
        courseTitle: course.title,
        amountKes: course.priceKes,
        method: 'mpesa-stk',
        status: 'pending',
        mpesaCheckoutRequestId: stkData.CheckoutRequestID || null,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return res.json({
        ok: true,
        verified: false,
        checkoutRequestId: stkData.CheckoutRequestID,
        message:
          'M-Pesa STK Push sent to your phone. Enter your PIN; course access unlocks automatically once Safaricom confirms payment.',
      });
    }

    return res.status(501).json({
      ok: false,
      message: 'Configure your card gateway webhook handler before enabling live card checkout.',
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message || 'Payment initiation error.' });
  }
});

/**
 * POST /payments/mpesa-callback
 * Server-to-server Safaricom Daraja callback. Verifies ResultCode === 0 and unlocks enrolment atomically.
 */
app.post('/payments/mpesa-callback', async (req, res) => {
  try {
    const callback = req.body?.Body?.stkCallback;
    if (!callback?.CheckoutRequestID) {
      return res.status(400).json({ ResultCode: 1, ResultDesc: 'Invalid callback payload' });
    }

    const snap = await db
      .collection('payments')
      .where('mpesaCheckoutRequestId', '==', callback.CheckoutRequestID)
      .limit(1)
      .get();

    if (snap.empty) {
      return res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
    }

    const payDoc = snap.docs[0];
    const payData = payDoc.data();

    if (callback.ResultCode === 0) {
      const items = callback.CallbackMetadata?.Item || [];
      const receipt =
        items.find((i) => i.Name === 'MpesaReceiptNumber')?.Value || `MPESA-${Date.now()}`;

      await db.runTransaction(async (tx) => {
        tx.update(payDoc.ref, {
          status: 'verified',
          receiptNumber: receipt,
          verifiedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        const enrRef = db.collection('enrolments').doc(`${payData.userId}_${payData.courseId}`);
        tx.set(
          enrRef,
          {
            userId: payData.userId,
            courseId: payData.courseId,
            paymentStatus: 'verified',
            paymentTransactionId: payDoc.id,
            completedLessonIds: [],
            progressPercent: 0,
            completionStatus: 'in-progress',
            enrolledAt: admin.firestore.FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
      });
    } else {
      await payDoc.ref.update({
        status: 'failed',
        failureReason: callback.ResultDesc || 'Cancelled or failed by user',
      });
    }

    return res.json({ ResultCode: 0, ResultDesc: 'Processed' });
  } catch (err) {
    return res.status(500).json({ ResultCode: 1, ResultDesc: err.message });
  }
});

/**
 * GET /certificates/verify/:code
 * Minimal-PII public verification endpoint compliant with Kenya Data Protection Act, 2019.
 */
app.get('/certificates/verify/:code', async (req, res) => {
  try {
    const code = String(req.params.code || '').trim().toUpperCase();
    const snap = await db
      .collection('certificates')
      .where('verificationCode', '==', code)
      .limit(1)
      .get();

    if (snap.empty) {
      return res.status(404).json({ valid: false, message: 'Certificate not found.' });
    }
    const c = snap.docs[0].data();
    return res.json({
      valid: c.status === 'valid',
      holderName: c.holderName,
      courseTitle: c.courseTitle,
      completionDate: c.completionDate,
      certificateNumber: c.certificateNumber,
      status: c.status,
    });
  } catch (err) {
    return res.status(500).json({ valid: false, message: 'Verification service error.' });
  }
});

exports.api = onRequest({ region: 'europe-west1' }, app);
