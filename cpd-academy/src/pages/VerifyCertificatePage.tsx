import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

export const VerifyCertificatePage: React.FC = () => {
  const { code } = useParams();
  const { findCertificateByCode, branding, isOnline } = useAcademy();
  const [inputCode, setInputCode] = useState(code || 'ICPD-VER-8F4K2A');
  const [searchedCode, setSearchedCode] = useState(code || '');

  const result = searchedCode ? findCertificateByCode(searchedCode) : undefined;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedCode(inputCode.trim());
  };

  return (
    <div className="min-h-screen bg-surface-bg px-4 py-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {branding.academyName}
        </Link>

        <div className="academy-card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-500">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-navy-900">Certificate Verification</h1>
              <p className="text-xs text-ink-600">
                Verify authenticity of an Instructify CPD Academy Certificate of Completion.
              </p>
            </div>
          </div>

          {!isOnline && (
            <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900">
              Internet connectivity is required for live server certificate verification.
            </p>
          )}

          <form onSubmit={handleSearch} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              required
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="Enter Verification Code or Certificate ID (e.g. ICPD-VER-8F4K2A)"
              className="field-input flex-1"
            />
            <button type="submit" className="btn-primary shrink-0">
              <Search className="h-4 w-4" /> Verify
            </button>
          </form>

          {searchedCode && (
            <div className="mt-6 border-t border-surface-divider pt-6">
              {result ? (
                <div
                  className={`rounded-2xl border p-5 ${
                    result.status === 'valid'
                      ? 'border-tealbrand-500/40 bg-tealbrand-100/40'
                      : 'border-red-300 bg-red-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {result.status === 'valid' ? (
                      <CheckCircle2 className="h-6 w-6 text-tealbrand-600" />
                    ) : (
                      <ShieldAlert className="h-6 w-6 text-red-600" />
                    )}
                    <h2 className="text-lg font-extrabold text-navy-900">
                      {result.status === 'valid'
                        ? 'Authentic Certificate of Completion'
                        : 'Certificate Revoked'}
                    </h2>
                  </div>

                  {/* Minimal personal data displayed in compliance with Kenya Data Protection Act, 2019 */}
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold text-ink-600">Certificate Holder</dt>
                      <dd className="font-bold text-navy-900">{result.holderName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-ink-600">Certificate Number</dt>
                      <dd className="font-bold text-navy-900">{result.certificateNumber}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold text-ink-600">Course Completed</dt>
                      <dd className="font-bold text-navy-900">{result.courseTitle}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-ink-600">Completion Date</dt>
                      <dd className="font-bold text-navy-900">{result.completionDate}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-ink-600">Verification Status</dt>
                      <dd className="font-bold uppercase text-tealbrand-600">{result.status}</dd>
                    </div>
                  </dl>

                  {result.status === 'revoked' && result.revokedReason && (
                    <p className="mt-3 text-xs font-semibold text-red-700">
                      Revocation Note: {result.revokedReason}
                    </p>
                  )}

                  <p className="mt-4 text-[11px] text-ink-600">
                    {branding.certificateDisclaimer} Personal contact details are withheld in
                    compliance with Kenya’s Data Protection Act, 2019.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
                  <p className="font-bold">No matching certificate found for "{searchedCode}".</p>
                  <p className="mt-1 text-xs">
                    Check the verification code printed beneath the QR code (for demo testing, try{' '}
                    <code>ICPD-VER-8F4K2A</code>).
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
