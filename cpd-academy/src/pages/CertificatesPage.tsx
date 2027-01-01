import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, Copy, Download, ExternalLink, Printer, ShieldCheck } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  downloadCertificatePdf,
  generateQrDataUrl,
  getVerificationUrl,
} from '../lib/certificatePdf';

export const CertificatesPage: React.FC = () => {
  const { currentUser, certificates, branding } = useAcademy();
  const [qrMap, setQrMap] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const myCerts = certificates.filter((c) => c.userId === currentUser?.id);

  useEffect(() => {
    let active = true;
    (async () => {
      const next: Record<string, string> = {};
      for (const c of myCerts) {
        next[c.id] = await generateQrDataUrl(getVerificationUrl(c.verificationCode));
      }
      if (active) setQrMap(next);
    })();
    return () => {
      active = false;
    };
  }, [myCerts.length]);

  const copyLink = async (id: string, code: string) => {
    await navigator.clipboard?.writeText(getVerificationUrl(code));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
            DIGITAL CERTIFICATION
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            My Certificates of Completion
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Download PDFs, print, or share public QR verification links for earned certificates.
          </p>
        </div>
        <Link to="/verify" className="btn-outline text-sm">
          <ShieldCheck className="h-4 w-4" /> Public Verification Portal
        </Link>
      </div>

      {myCerts.length === 0 ? (
        <div className="academy-card p-10 text-center">
          <Award className="mx-auto h-11 w-11 text-gold-600" />
          <h2 className="mt-3 text-lg font-bold text-navy-900">No certificates earned yet</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-ink-600">
            Complete all lessons, submit required practical activities, and pass the final
            competency assessment (70%+) to automatically generate your certificate.
          </p>
          <Link to="/my-learning" className="btn-primary mt-5">
            Go to My Learning
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {myCerts.map((cert) => (
            <div
              key={cert.id}
              className="academy-card overflow-hidden border-2 border-navy-900/15"
            >
              {/* Branded Certificate Preview */}
              <div className="bg-navy-900 px-6 py-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold tracking-wide uppercase">
                      {branding.academyName}
                    </p>
                    <p className="text-xs text-gold-500">{branding.tagline}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      cert.status === 'valid'
                        ? 'bg-tealbrand-500 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {cert.status === 'valid' ? 'VERIFIED VALID' : 'REVOKED'}
                  </span>
                </div>
              </div>
              <div className="h-1 bg-gold-500" />

              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-9">
                  <p className="text-xs font-bold uppercase tracking-widest text-royal-600">
                    Certificate of Completion
                  </p>
                  <p className="mt-3 text-xs text-ink-600">This certifies that</p>
                  <h2 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    {cert.holderName}
                  </h2>
                  <p className="mt-2 text-sm text-ink-600">
                    has successfully completed all required lessons, practical activities, and
                    competency assessments for:
                  </p>
                  <p className="mt-1.5 text-lg font-extrabold text-ink-900">{cert.courseTitle}</p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-navy-800">
                    <span className="rounded-lg bg-royal-50 px-3 py-1.5">
                      Learning Hours: {cert.learningHours} Hours
                    </span>
                    <span className="rounded-lg bg-royal-50 px-3 py-1.5">
                      Completed: {cert.completionDate}
                    </span>
                    <span className="rounded-lg bg-royal-50 px-3 py-1.5">
                      ID: {cert.certificateNumber}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] leading-relaxed text-ink-400">
                    {branding.certificateDisclaimer}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-bg p-4 text-center lg:col-span-3">
                  {qrMap[cert.id] && (
                    <img
                      src={qrMap[cert.id]}
                      alt={`QR verification code for ${cert.certificateNumber}`}
                      className="h-32 w-32 rounded-xl border border-surface-border bg-white p-1.5"
                    />
                  )}
                  <p className="mt-2 text-[11px] font-bold text-navy-900">
                    Code: {cert.verificationCode}
                  </p>
                  <Link
                    to={`/verify/${cert.verificationCode}`}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-royal-600 hover:underline"
                  >
                    Open Verify Page <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Action Bar */}
              <div className="no-print flex flex-wrap items-center gap-2.5 border-t border-surface-divider bg-surface-bg px-6 py-4">
                <button
                  type="button"
                  onClick={() => downloadCertificatePdf(cert, branding)}
                  className="btn-primary py-2 text-xs"
                >
                  <Download className="h-4 w-4" /> Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-outline py-2 text-xs"
                >
                  <Printer className="h-4 w-4" /> Print Certificate
                </button>
                <button
                  type="button"
                  onClick={() => copyLink(cert.id, cert.verificationCode)}
                  className="btn-outline py-2 text-xs"
                >
                  {copiedId === cert.id ? (
                    <>
                      <Check className="h-4 w-4 text-tealbrand-500" /> Copied Verification Link
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Share Verification Link
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
