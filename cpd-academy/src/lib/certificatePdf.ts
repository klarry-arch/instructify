import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { CertificateRecord, PlatformBranding } from '../types/academy';
import { publicAppUrl } from './firebase';

export function getVerificationUrl(verificationCode: string): string {
  return `${publicAppUrl}/verify/${encodeURIComponent(verificationCode)}`;
}

export async function generateQrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    width: 240,
    margin: 1,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#0D306F',
      light: '#FFFFFF',
    },
  });
}

export async function downloadCertificatePdf(
  cert: CertificateRecord,
  branding: PlatformBranding
): Promise<void> {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const w = doc.internal.pageSize.getWidth(); // 297mm
  const h = doc.internal.pageSize.getHeight(); // 210mm

  // Outer Deep Navy border
  doc.setFillColor(246, 248, 252);
  doc.rect(0, 0, w, h, 'F');
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(10, 10, w - 20, h - 20, 4, 4, 'F');

  // Double border: Navy + Gold
  doc.setDrawColor(13, 48, 111);
  doc.setLineWidth(1.6);
  doc.roundedRect(12, 12, w - 24, h - 24, 3, 3, 'S');
  doc.setDrawColor(255, 201, 40);
  doc.setLineWidth(0.9);
  doc.roundedRect(15.5, 15.5, w - 31, h - 31, 2, 2, 'S');

  // Top Navy Header Band
  doc.setFillColor(13, 48, 111);
  doc.rect(16, 16, w - 32, 26, 'F');

  // Gold accent ribbon under header band
  doc.setFillColor(255, 201, 40);
  doc.rect(16, 42, w - 32, 2.2, 'F');

  // Academy Logo & Title in Header
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text(branding.academyName.toUpperCase(), w / 2, 28, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(220, 234, 255);
  doc.text(branding.tagline, w / 2, 35.5, { align: 'center' });

  // Certificate Title
  doc.setTextColor(22, 82, 184);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('CERTIFICATE OF COMPLETION', w / 2, 57, { align: 'center' });

  doc.setTextColor(88, 97, 116);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('This certifies that', w / 2, 68, { align: 'center' });

  // Recipient Name
  doc.setTextColor(13, 48, 111);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text(cert.holderName, w / 2, 84, { align: 'center' });

  // Gold underline beneath name
  doc.setDrawColor(255, 201, 40);
  doc.setLineWidth(1.1);
  doc.line(w / 2 - 58, 89, w / 2 + 58, 89);

  // Completion statement
  doc.setTextColor(88, 97, 116);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text(
    'has successfully completed all required lessons, practical classroom activities, and competency assessments for',
    w / 2,
    101,
    { align: 'center' }
  );

  // Course Title
  doc.setTextColor(23, 32, 51);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(cert.courseTitle, w / 2, 114, { align: 'center' });

  // Pill metadata: Learning Hours & Date
  doc.setFillColor(241, 246, 255);
  doc.setDrawColor(220, 234, 255);
  doc.roundedRect(w / 2 - 74, 122, 148, 13, 6.5, 6.5, 'FD');
  doc.setTextColor(18, 63, 145);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(
    `Total Learning Hours: ${cert.learningHours} Hours   •   Date of Completion: ${cert.completionDate}`,
    w / 2,
    130,
    { align: 'center' }
  );

  // Bottom Left: Authorized Signature
  doc.setDrawColor(120, 131, 151);
  doc.setLineWidth(0.4);
  doc.line(30, 165, 102, 165);
  doc.setTextColor(13, 48, 111);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(branding.authorizedSignatoryName, 30, 171);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(88, 97, 116);
  doc.text(branding.authorizedSignatoryTitle, 30, 176.5);

  // Bottom Center: Certificate ID & Disclaimer
  doc.setTextColor(23, 32, 51);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`Certificate ID: ${cert.certificateNumber}`, w / 2, 163, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(88, 97, 116);
  doc.text(`Verification Code: ${cert.verificationCode}`, w / 2, 169, { align: 'center' });
  doc.setFontSize(7.5);
  const disclaimerLines = doc.splitTextToSize(branding.certificateDisclaimer, 106);
  doc.text(disclaimerLines, w / 2, 176, { align: 'center' });

  // Bottom Right: QR Code
  const verifyUrl = getVerificationUrl(cert.verificationCode);
  const qrData = await generateQrDataUrl(verifyUrl);
  doc.addImage(qrData, 'PNG', w - 58, 145, 29, 29);
  doc.setFontSize(7.5);
  doc.setTextColor(22, 82, 184);
  doc.text('Scan to Verify Online', w - 43.5, 178.5, { align: 'center' });

  doc.save(`${cert.certificateNumber}-${cert.holderName.replace(/\s+/g, '_')}.pdf`);
}
