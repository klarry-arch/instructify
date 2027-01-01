import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, KeyRound, Shield, UserCheck, Users } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { KENYAN_COUNTIES } from '../data/flagshipCourses';

export const AuthPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialMode = params.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(initialMode);
  const { login, register, loginAsDemoRole, isDemoMode, branding } = useAcademy();
  const navigate = useNavigate();

  // Login fields
  const [email, setEmail] = useState('teacher@instructify.co.ke');
  const [password, setPassword] = useState('demo1234');

  // Register fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+254');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [school, setSchool] = useState('');
  const [county, setCounty] = useState('Nairobi');
  const [teachingLevel, setTeachingLevel] = useState('Junior School (Grade 7–9)');

  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.message });
      return;
    }
    navigate('/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setFeedback({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    const res = register({
      fullName,
      email,
      phone,
      password,
      school,
      county,
      teachingLevel,
    });
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.message });
      return;
    }
    navigate('/dashboard');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setFeedback({ type: 'error', text: 'Enter your registered email address.' });
      return;
    }
    setFeedback({
      type: 'success',
      text: `Password recovery link instructions prepared for ${email}. Check your inbox (or sign in with a Demo Account in local mode).`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-surface-bg to-[#E4EEFF] px-4 py-8">
      <div className="mx-auto max-w-[1040px]">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Instructify CPD Academy
        </Link>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Panel: Value & Demo Accounts */}
          <div className="flex flex-col justify-between rounded-[24px] bg-navy-900 p-7 text-white lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5">
                <img src="/icons/icon.svg" alt="Instructify" className="h-10 w-10 rounded-xl" />
                <div>
                  <p className="text-base font-extrabold">{branding.academyName}</p>
                  <p className="text-xs text-gold-500">{branding.tagline}</p>
                </div>
              </div>

              <h1 className="mt-6 text-2xl font-extrabold leading-snug">
                Continue building practical digital teaching skills.
              </h1>
              <ul className="mt-5 space-y-3 text-sm text-royal-100">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>Step-by-step lessons in Digital Literacy, ICT Integration &amp; AI.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>Resume exactly where you stopped on Android or Windows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>Automatic PDF certificates with public QR verification.</span>
                </li>
              </ul>
            </div>

            {isDemoMode && (
              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-500">
                  Instant Demo Access (3 Roles)
                </p>
                <p className="mt-1 text-xs text-royal-100">
                  Test the full Teacher, Instructor, or Admin experience in one click:
                </p>
                <div className="mt-3 grid gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDemoRole('learner');
                      navigate('/dashboard');
                    }}
                    className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-left text-xs font-bold text-navy-900 hover:bg-gold-100"
                  >
                    <span className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 text-royal-600" /> Teacher (Grace Njeri)
                    </span>
                    <span className="text-royal-600">Sign In →</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDemoRole('instructor');
                      navigate('/admin');
                    }}
                    className="flex items-center justify-between rounded-xl bg-white/15 px-3.5 py-2.5 text-left text-xs font-bold text-white hover:bg-white/25"
                  >
                    <span className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gold-500" /> Instructor (Dr. Samuel)
                    </span>
                    <span>Open Studio →</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      loginAsDemoRole('admin');
                      navigate('/admin');
                    }}
                    className="flex items-center justify-between rounded-xl bg-white/15 px-3.5 py-2.5 text-left text-xs font-bold text-white hover:bg-white/25"
                  >
                    <span className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-tealbrand-100" /> Administrator (Alex)
                    </span>
                    <span>Open Portal →</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Form */}
          <div className="academy-card p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex gap-2 rounded-xl bg-surface-bg p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setFeedback(null);
                }}
                className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
                  mode === 'login' ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setFeedback(null);
                  setEmail('');
                  setPassword('');
                }}
                className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
                  mode === 'register' ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-600'
                }`}
              >
                Create Teacher Account
              </button>
            </div>

            {feedback && (
              <div
                className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium ${
                  feedback.type === 'error'
                    ? 'bg-red-50 text-red-700 ring-1 ring-red-200'
                    : 'bg-tealbrand-100 text-tealbrand-600'
                }`}
              >
                {feedback.text}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-input"
                    placeholder="you@school.ac.ke"
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="login-password" className="text-sm font-semibold text-ink-900">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setFeedback(null);
                      }}
                      className="text-xs font-semibold text-royal-600 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field-input"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Sign In to My Learning
                </button>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="reg-name" className="field-label">
                      Full Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="field-input"
                      placeholder="e.g. Mary Akinyi Otieno"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="field-label">
                      Phone Number (M-Pesa) *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field-input"
                      placeholder="+254712345678"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="field-label">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-input"
                    placeholder="teacher@example.com"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="reg-pass" className="field-label">
                      Password *
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-confirm" className="field-label">
                      Confirm Password *
                    </label>
                    <input
                      id="reg-confirm"
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="field-input"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="reg-school" className="field-label">
                      School / Institution
                    </label>
                    <input
                      id="reg-school"
                      type="text"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className="field-input"
                      placeholder="Optional"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-county" className="field-label">
                      County
                    </label>
                    <select
                      id="reg-county"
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
                  <div>
                    <label htmlFor="reg-level" className="field-label">
                      Teaching Level
                    </label>
                    <select
                      id="reg-level"
                      value={teachingLevel}
                      onChange={(e) => setTeachingLevel(e.target.value)}
                      className="field-input"
                    >
                      <option>Pre-Primary (PP1–PP2)</option>
                      <option>Primary (Grade 1–6)</option>
                      <option>Junior School (Grade 7–9)</option>
                      <option>Senior School (Grade 10–12)</option>
                      <option>TVET / TTC / University</option>
                      <option>School Administrator</option>
                    </select>
                  </div>
                </div>

                <p className="text-xs text-ink-600">
                  Your details are handled in line with Kenya’s Data Protection Act, 2019 and used
                  only for your learning progress and completion certificates.
                </p>

                <button type="submit" className="btn-primary w-full">
                  Create Account &amp; Start Learning
                </button>
              </form>
            )}

            {mode === 'reset' && (
              <form onSubmit={handleReset} className="space-y-4">
                <div className="flex items-center gap-2 text-navy-900">
                  <KeyRound className="h-5 w-5 text-royal-600" />
                  <h2 className="text-lg font-bold">Password Recovery</h2>
                </div>
                <p className="text-sm text-ink-600">
                  Enter your registered email address and we will send password reset instructions.
                </p>
                <div>
                  <label htmlFor="reset-email" className="field-label">
                    Email Address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-input"
                  />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="btn-primary flex-1">
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="btn-outline"
                  >
                    Back
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
