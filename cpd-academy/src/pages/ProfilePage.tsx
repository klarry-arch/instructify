import React, { useState } from 'react';
import { CheckCircle2, Receipt, RefreshCw, Save, Shield, User } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { KENYAN_COUNTIES } from '../data/flagshipCourses';

export const ProfilePage: React.FC = () => {
  const { currentUser, updateProfile, payments, isDemoMode, loginAsDemoRole, resetDemoData } =
    useAcademy();
  if (!currentUser) return null;

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [phone, setPhone] = useState(currentUser.phone);
  const [school, setSchool] = useState(currentUser.school || '');
  const [county, setCounty] = useState(currentUser.county || 'Nairobi');
  const [teachingLevel, setTeachingLevel] = useState(
    currentUser.teachingLevel || 'Junior School (Grade 7–9)'
  );
  const [saved, setSaved] = useState(false);

  const myPayments = payments.filter((p) => p.userId === currentUser.id);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ fullName, phone, school, county, teachingLevel });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-royal-600">ACCOUNT &amp; RECEIPTS</p>
        <h1 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">My Profile</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="academy-card space-y-4 p-6 lg:col-span-7">
          <div className="flex items-center gap-2.5 border-b border-surface-divider pb-3">
            <User className="h-5 w-5 text-royal-600" />
            <h2 className="text-base font-bold text-navy-900">Educator Details</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="field-label">
                Full Name (Appears on Certificates)
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="field-label">
                Phone Number (M-Pesa)
              </label>
              <input
                id="prof-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="prof-school" className="field-label">
                School / Institution
              </label>
              <input
                id="prof-school"
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="prof-county" className="field-label">
                County
              </label>
              <select
                id="prof-county"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="field-input"
              >
                {KENYAN_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="prof-level" className="field-label">
                Teaching Level
              </label>
              <input
                id="prof-level"
                type="text"
                value={teachingLevel}
                onChange={(e) => setTeachingLevel(e.target.value)}
                className="field-input"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="btn-primary py-2.5 text-sm">
              <Save className="h-4 w-4" /> Save Changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-tealbrand-600">
                <CheckCircle2 className="h-4 w-4" /> Profile updated
              </span>
            )}
          </div>
        </form>

        <div className="space-y-6 lg:col-span-5">
          {/* Payment Receipts */}
          <div className="academy-card p-6">
            <div className="flex items-center gap-2 border-b border-surface-divider pb-3">
              <Receipt className="h-5 w-5 text-royal-600" />
              <h2 className="text-base font-bold text-navy-900">Payment History &amp; Receipts</h2>
            </div>
            <div className="mt-4 space-y-3">
              {myPayments.length === 0 ? (
                <p className="text-xs text-ink-600">No payment transactions recorded yet.</p>
              ) : (
                myPayments.map((tx) => (
                  <div key={tx.id} className="rounded-xl bg-surface-bg p-3 text-xs">
                    <div className="flex justify-between font-bold text-navy-900">
                      <span>{tx.receiptNumber}</span>
                      <span>KES {tx.amountKes.toLocaleString()}</span>
                    </div>
                    <p className="mt-0.5 text-ink-600">{tx.courseTitle}</p>
                    <p className="mt-0.5 text-[11px] text-ink-400">
                      {tx.method.toUpperCase()} • {tx.phoneOrMaskedCard} • {tx.status.toUpperCase()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Demo Role Switcher */}
          {isDemoMode && (
            <div className="academy-card border-gold-500/40 bg-gold-100/20 p-5">
              <div className="flex items-center gap-2 text-navy-900">
                <Shield className="h-4 w-4 text-royal-600" />
                <h2 className="text-sm font-bold">Demo Role Switcher</h2>
              </div>
              <p className="mt-1 text-xs text-ink-600">
                Current Role: <strong className="capitalize">{currentUser.role}</strong>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(['learner', 'instructor', 'admin'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => loginAsDemoRole(r)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize ${
                      currentUser.role === r
                        ? 'bg-navy-900 text-white'
                        : 'border border-surface-border bg-white text-ink-900'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={resetDemoData}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Reset Local Demo Data
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
