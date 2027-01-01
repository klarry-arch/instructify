import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, getEnrolment, initiateCoursePayment, isDemoMode, currentUser } = useAcademy();

  const course = courses.find((c) => c.id === courseId);
  const enrolment = course ? getEnrolment(course.id) : undefined;

  const [showCheckout, setShowCheckout] = useState(false);
  const [method, setMethod] = useState<'mpesa-stk' | 'card'>('mpesa-stk');
  const [phone, setPhone] = useState(currentUser?.phone || '+254712345678');
  const [cardNumber, setCardNumber] = useState('');
  const [processing, setProcessing] = useState(false);
  const [payFeedback, setPayFeedback] = useState<{ ok: boolean; text: string; receipt?: string } | null>(
    null
  );

  if (!course) {
    return (
      <div className="academy-card p-8 text-center">
        <h1 className="text-xl font-bold text-navy-900">Course not found</h1>
        <Link to="/courses" className="btn-outline mt-4">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const firstLessonId = course.modules[0]?.lessons[0]?.id;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setPayFeedback(null);
    const res = await initiateCoursePayment(
      course.id,
      method,
      method === 'mpesa-stk' ? phone : cardNumber
    );
    setProcessing(false);
    setPayFeedback({
      ok: res.ok,
      text: res.message,
      receipt: res.transaction?.receiptNumber,
    });
    if (res.ok && firstLessonId) {
      setTimeout(() => navigate(`/learn/${course.id}/${firstLessonId}`), 1100);
    }
  };

  return (
    <div className="space-y-6">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Course Catalogue
      </Link>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Overview & Syllabus */}
        <div className="space-y-6 lg:col-span-8">
          <div className="academy-card overflow-hidden">
            <img src={course.thumbnail} alt={course.title} className="h-56 w-full object-cover" />
            <div className="p-6">
              <span className="inline-flex rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal-600">
                {course.pathwayTitle}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {course.title}
              </h1>
              <p className="mt-2 text-base text-ink-600">{course.description}</p>

              <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-ink-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-royal-600" /> {course.durationHours} Learning Hours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-royal-600" /> {course.modules.length} Modules
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-gold-600" /> Certificate of Completion
                </span>
              </div>

              <div className="mt-6 border-t border-surface-divider pt-5">
                <h2 className="text-base font-bold text-navy-900">What You Will Achieve</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-600">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealbrand-500" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Structured Modules & Lessons */}
          <div className="academy-card p-6">
            <h2 className="text-lg font-extrabold text-navy-900">Course Structure</h2>
            <p className="mt-1 text-xs text-ink-600">
              Every lesson follows the 5-stage Instructify model: LEARN → WATCH → PRACTISE → ASSESS → APPLY.
            </p>
            <div className="mt-4 space-y-4">
              {course.modules.map((mod) => (
                <div key={mod.id} className="rounded-2xl border border-surface-border bg-surface-bg p-4">
                  <h3 className="text-sm font-bold text-navy-900">{mod.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-600">{mod.description}</p>
                  <ul className="mt-3 space-y-2">
                    {mod.lessons.map((les) => (
                      <li
                        key={les.id}
                        className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          {enrolment ? (
                            <CheckCircle2
                              className={`h-4 w-4 ${
                                enrolment.completedLessonIds.includes(les.id)
                                  ? 'text-tealbrand-500'
                                  : 'text-ink-400'
                              }`}
                            />
                          ) : (
                            <Lock className="h-4 w-4 text-ink-400" />
                          )}
                          <span className="font-medium text-ink-900">{les.title}</span>
                        </div>
                        <span className="text-xs font-semibold text-ink-400">
                          {les.durationMinutes} min
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Enrolment & Payment Card */}
        <div className="lg:col-span-4">
          <div className="academy-card sticky top-24 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              {enrolment ? 'ENROLLED COURSE' : 'PAY-PER-COURSE ACCESS'}
            </p>
            <p className="mt-2 text-3xl font-extrabold text-navy-900">
              KES {course.priceKes.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-ink-600">
              One-time payment • Full self-paced access • Automatic PDF certificate upon completion
            </p>

            {enrolment ? (
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-tealbrand-100 px-3.5 py-2.5 text-xs font-bold text-tealbrand-600">
                  Access Active ({enrolment.progressPercent}% completed)
                </div>
                <Link
                  to={`/learn/${course.id}/${enrolment.lastLessonId || firstLessonId}`}
                  className="btn-primary w-full"
                >
                  Continue Learning <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : !showCheckout ? (
              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowCheckout(true)}
                  className="btn-primary w-full"
                >
                  Enrol Now — KES {course.priceKes.toLocaleString()}
                </button>
                <div className="rounded-xl bg-royal-50 p-3 text-xs text-ink-600">
                  <p className="flex items-center gap-1.5 font-bold text-navy-900">
                    <ShieldCheck className="h-4 w-4 text-tealbrand-500" /> Server-Verified Security
                  </p>
                  <p className="mt-1">
                    Paid courses unlock only after backend transaction confirmation via M-Pesa Daraja
                    or card gateway.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePay} className="mt-5 space-y-4 border-t border-surface-divider pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMethod('mpesa-stk')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold ${
                      method === 'mpesa-stk'
                        ? 'border-tealbrand-500 bg-tealbrand-100 text-tealbrand-600'
                        : 'border-surface-border bg-white text-ink-600'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" /> M-Pesa STK
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('card')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold ${
                      method === 'card'
                        ? 'border-royal-600 bg-royal-50 text-royal-600'
                        : 'border-surface-border bg-white text-ink-600'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" /> Debit / Credit
                  </button>
                </div>

                {method === 'mpesa-stk' ? (
                  <div>
                    <label htmlFor="mpesa-phone" className="field-label">
                      M-Pesa Phone Number (Kenya)
                    </label>
                    <input
                      id="mpesa-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field-input"
                      placeholder="+254712345678"
                    />
                    <p className="mt-1 text-[11px] text-ink-400">
                      An STK Push prompt will be sent to your handset to authorize KES{' '}
                      {course.priceKes.toLocaleString()}.
                    </p>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="card-num" className="field-label">
                      Card Number (Visa / Mastercard)
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="field-input"
                      placeholder="4242 •••• •••• 4242"
                    />
                  </div>
                )}

                {isDemoMode && (
                  <p className="rounded-xl bg-gold-100 px-3 py-2 text-[11px] font-semibold text-ink-900">
                    Demo Sandbox Mode: Simulates the server-verified M-Pesa/Card callback locally so
                    you can test receipts &amp; course unlocking. Disabled automatically in production
                    when <code>VITE_ALLOW_DEMO_MODE=false</code>.
                  </p>
                )}

                {payFeedback && (
                  <div
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold ${
                      payFeedback.ok
                        ? 'bg-tealbrand-100 text-tealbrand-600'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {payFeedback.text}
                  </div>
                )}

                <button type="submit" disabled={processing} className="btn-primary w-full">
                  {processing
                    ? 'Verifying Payment...'
                    : `Pay KES ${course.priceKes.toLocaleString()} Now`}
                </button>
              </form>
            )}

            <div className="mt-6 border-t border-surface-divider pt-4 text-xs text-ink-600">
              <p className="font-bold text-ink-900">Facilitator</p>
              <p className="mt-0.5">{course.instructorName}</p>
              <p className="text-ink-400">{course.instructorTitle}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
