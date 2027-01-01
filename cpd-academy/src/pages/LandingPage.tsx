import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Laptop,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { LEARNING_PATHWAYS } from '../data/flagshipCourses';
import { useAcademy } from '../context/AcademyContext';

const FIVE_STAGES = [
  { step: '01', name: 'LEARN', desc: 'Short, crystal-clear Kenyan classroom explanations.' },
  { step: '02', name: 'WATCH', desc: 'Guided step-by-step demonstrations you can follow easily.' },
  { step: '03', name: 'PRACTISE', desc: 'Hands-on activities that build real digital teaching artefacts.' },
  { step: '04', name: 'ASSESS', desc: 'Interactive knowledge checks and competency assessments.' },
  { step: '05', name: 'APPLY', desc: 'Immediate classroom application aligned to Kenya’s CBE.' },
];

export const LandingPage: React.FC = () => {
  const { courses, currentUser, branding } = useAcademy();
  const flagship = courses.filter((c) => c.published);

  return (
    <div className="min-h-screen bg-surface-bg text-ink-900">
      {/* Top Announcement Ribbon */}
      <div className="bg-navy-900 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        <span>2026 Self-Paced Teacher Intake Open — Practical Digital Literacy, ICT &amp; AI Courses</span>
        <Link
          to="/auth?mode=register"
          className="ml-3 inline-flex items-center rounded-lg bg-gold-500 px-2.5 py-0.5 text-xs font-bold text-ink-900 hover:bg-gold-600"
        >
          Join Academy
        </Link>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-surface-divider bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/icons/icon.svg" alt="Instructify CPD Academy" className="h-10 w-10 rounded-xl" />
            <div>
              <span className="block text-base font-extrabold tracking-tight text-navy-900">
                {branding.academyName}
              </span>
              <span className="block text-[11px] font-semibold text-royal-600">
                {branding.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-[15px] font-semibold text-ink-900 md:flex">
            <a href="#pathways" className="hover:text-royal-600">
              Pathways
            </a>
            <a href="#courses" className="hover:text-royal-600">
              Flagship Courses
            </a>
            <a href="#how-it-works" className="hover:text-royal-600">
              5-Stage Method
            </a>
            <Link to="/verify" className="hover:text-royal-600">
              Verify Certificate
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <Link to="/dashboard" className="btn-primary py-2.5 text-sm">
                Go to Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link to="/auth" className="btn-outline px-4 py-2 text-sm">
                  Log In
                </Link>
                <Link to="/auth?mode=register" className="btn-primary px-4 py-2 text-sm">
                  Start Learning
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="h-1 bg-gold-500" />
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-50 via-white to-[#E4EEFF] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-royal-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
              <Sparkles className="h-3.5 w-3.5 text-royal-600" />
              Practical CPD for Kenyan Educators
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[54px]">
              Learn Digital Skills.{' '}
              <span className="text-royal-600">Transform Your Teaching.</span>
            </h1>
            <p className="mt-5 max-w-[580px] text-lg leading-relaxed text-ink-600">
              A simple, modern Continuous Professional Development academy helping teachers build
              confidence in Digital Literacy, ICT Integration, and Artificial Intelligence — at your
              own pace on Windows laptops or Android phones.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link to={currentUser ? '/courses' : '/auth?mode=register'} className="btn-primary">
                Explore Flagship Courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/verify" className="btn-outline">
                Verify a Certificate
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-tealbrand-500" /> Self-paced &amp; CBC-aligned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-tealbrand-500" /> M-Pesa &amp; Card checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-tealbrand-500" /> QR-verifiable PDF certificates
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-surface-border bg-navy-900 p-6 text-white shadow-card-hover">
              <img
                src="/images/hero.jpg"
                alt="Kenyan educators collaborating with an interactive digital smart board"
                className="h-56 w-full rounded-2xl object-cover"
              />
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-royal-100">
                  <span>TEACHER JOURNEY</span>
                  <span className="rounded-full bg-tealbrand-500/20 px-2.5 py-0.5 text-tealbrand-100">
                    PWA Ready
                  </span>
                </div>
                <p className="text-base font-bold text-white">
                  Register → Select Course → Pay via M-Pesa → Practise → Earn Certificate
                </p>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="text-lg font-extrabold text-gold-500">3</p>
                    <p className="text-[11px] text-royal-100">Pathways</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="text-lg font-extrabold text-gold-500">5-Step</p>
                    <p className="text-[11px] text-royal-100">Practical Flow</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="text-lg font-extrabold text-gold-500">QR</p>
                    <p className="text-[11px] text-royal-100">PDF Certs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-surface-divider bg-white py-6">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Smartphone, title: 'Android & Windows PWA', sub: 'Install directly on phone or laptop' },
            { icon: WifiOff, title: 'Low-Bandwidth Friendly', sub: 'Cache lessons for offline reading' },
            { icon: ShieldCheck, title: 'Server-Verified M-Pesa', sub: 'Secure STK Push & receipts' },
            { icon: Award, title: 'Verifiable Certificates', sub: 'Auto PDF with public QR check' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink-900">{title}</p>
                <p className="text-xs text-ink-600">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Learning Pathways */}
      <section id="pathways" className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              STRUCTURED CPD PATHWAYS
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Three focused pathways for modern Kenyan teachers
            </h2>
            <p className="mt-3 text-base text-ink-600">
              Progress from core computer confidence to ICT integration and responsible Artificial
              Intelligence in the classroom.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEARNING_PATHWAYS.map((p) => {
              const pathwayImage =
                p.id === 'digital-literacy'
                  ? '/images/pathway-digital.jpg'
                  : p.id === 'ict-integration'
                    ? '/images/pathway-ict.jpg'
                    : '/images/pathway-ai.jpg';
              return (
                <div key={p.id} className="academy-card-hover flex flex-col overflow-hidden">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900">
                    <img
                      src={pathwayImage}
                      alt={p.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex w-fit rounded-lg bg-royal-50 px-3 py-1 text-xs font-bold text-royal-600">
                      {p.code}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-navy-900">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.objective}</p>
                    <ul className="mt-5 space-y-2 border-t border-surface-divider pt-4 text-sm text-ink-900">
                      {p.courseSummaries.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealbrand-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Courses */}
      <section id="courses" className="bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
                FLAGSHIP LAUNCH COURSES
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Start with our practical launch programmes
              </h2>
            </div>
            <Link to={currentUser ? '/courses' : '/auth?mode=register'} className="btn-outline text-sm">
              View Full Catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {flagship.map((course) => (
              <div key={course.id} className="academy-card-hover flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] bg-navy-900">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy-900">
                    {course.level}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wide text-royal-600">
                    {course.pathwayTitle}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-navy-900">{course.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-600">{course.description}</p>

                  <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-ink-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4 text-royal-600" /> {course.durationHours} Hours
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-4 w-4 text-royal-600" /> {course.modules.length} Modules
                    </span>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-surface-divider pt-5">
                    <div>
                      <p className="text-xs text-ink-400">Introductory Fee</p>
                      <p className="text-xl font-extrabold text-navy-900">
                        KES {course.priceKes.toLocaleString()}
                      </p>
                    </div>
                    <Link
                      to={currentUser ? `/courses/${course.id}` : '/auth?mode=register'}
                      className="btn-primary px-4 py-2.5 text-sm"
                    >
                      Enrol Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Stage Practical Learning Method */}
      <section id="how-it-works" className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              BUILT FOR REAL COMPETENCY
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Every lesson follows five practical stages
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_STAGES.map((s) => (
              <div key={s.step} className="academy-card p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-xs font-extrabold text-gold-500">
                  {s.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-navy-900">{s.name}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 py-10 text-royal-100">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="text-base font-extrabold text-white">{branding.academyName}</p>
            <p className="text-xs text-royal-100/80">
              {branding.tagline} • Designed with Kenya’s Data Protection Act, 2019 in mind.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link to="/verify" className="hover:text-white hover:underline">
              Verify Certificate
            </Link>
            <Link to="/auth" className="hover:text-white hover:underline">
              Teacher Login
            </Link>
            <span className="inline-flex items-center gap-1 text-gold-500">
              <Laptop className="h-3.5 w-3.5" /> <PlayCircle className="h-3.5 w-3.5" /> PWA Enabled
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
