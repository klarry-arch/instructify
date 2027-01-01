import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  Palette,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { Lesson, UserRole } from '../types/academy';

type AdminTab = 'overview' | 'courses' | 'submissions' | 'learners' | 'payments' | 'certificates' | 'branding';

export const AdminPortalPage: React.FC = () => {
  const {
    currentUser,
    users,
    courses,
    enrolments,
    submissions,
    payments,
    certificates,
    branding,
    toggleCoursePublish,
    addLessonToModule,
    reviewSubmission,
    issueComplimentaryEnrolment,
    updateUserRole,
    revokeCertificate,
    reissueCertificate,
    updateBranding,
  } = useAcademy();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [statusMsg, setStatusMsg] = useState('');

  // Quick Lesson Authoring Form
  const [targetCourseId, setTargetCourseId] = useState(courses[0]?.id || '');
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonSummary, setNewLessonSummary] = useState('');
  const [newLessonDuration, setNewLessonDuration] = useState(25);

  // Complimentary Enrolment
  const [grantUserId, setGrantUserId] = useState(users[0]?.id || '');
  const [grantCourseId, setGrantCourseId] = useState(courses[1]?.id || courses[0]?.id || '');

  if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'instructor')) {
    return (
      <div className="academy-card p-8 text-center">
        <ShieldCheck className="mx-auto h-10 w-10 text-red-600" />
        <h1 className="mt-3 text-xl font-bold text-navy-900">Restricted Access</h1>
        <p className="mt-1 text-sm text-ink-600">
          This portal requires an Instructor or Administrator account.
        </p>
      </div>
    );
  }

  const totalRevenue = payments
    .filter((p) => p.status === 'verified')
    .reduce((sum, p) => sum + p.amountKes, 0);
  const completedCount = enrolments.filter((e) => e.completionStatus === 'completed').length;

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === targetCourseId);
    const mod = course?.modules[0];
    if (!course || !mod || !newLessonTitle.trim()) return;
    const lesson: Lesson = {
      id: `les-custom-${Date.now().toString(36)}`,
      moduleId: mod.id,
      title: newLessonTitle.trim(),
      durationMinutes: Number(newLessonDuration) || 25,
      learningOutcomes: ['Apply the core digital skill demonstrated in this lesson.'],
      requiredTools: ['Laptop or Android Smartphone'],
      prerequisites: 'None',
      learnSections: [
        {
          heading: 'Core Concept',
          body:
            newLessonSummary.trim() ||
            'Practical Kenyan classroom guide authored in Instructify CPD Academy.',
        },
      ],
      demoTitle: `Guided Walkthrough: ${newLessonTitle.trim()}`,
      demoVideoCaption: 'Step-by-step teacher demonstration.',
      demoSteps: [
        { stepNumber: 1, title: 'Prepare Materials', instruction: 'Open your workspace and review the KICD sub-strand.' },
        { stepNumber: 2, title: 'Apply in Practice', instruction: 'Follow the guided classroom activity step by step.' },
      ],
      activity: {
        id: `act-${Date.now().toString(36)}`,
        title: `Practical Application: ${newLessonTitle.trim()}`,
        instructions: ['Share a brief classroom example applying this lesson.'],
        submissionType: 'any',
        rubricCriteria: ['Practical classroom relevance', 'Clarity of application'],
        required: true,
      },
      knowledgeCheck: [
        {
          id: `kc-${Date.now().toString(36)}`,
          type: 'true-false',
          prompt: 'This lesson emphasizes practical classroom application.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation: 'Every Instructify CPD Academy lesson focuses on real teaching competencies.',
        },
      ],
      summary: {
        keyPoints: ['Practical teacher competency strengthened.'],
        skillsAcquired: [newLessonTitle.trim()],
        classroomApplication: 'Apply this technique in your next scheduled lesson.',
      },
      sequence: mod.lessons.length + 1,
    };
    addLessonToModule(course.id, mod.id, lesson);
    setNewLessonTitle('');
    setNewLessonSummary('');
    setStatusMsg(`Added lesson "${lesson.title}" to ${course.title}.`);
  };

  const exportCsvReport = () => {
    const rows = [
      ['Receipt', 'Learner', 'Email', 'Course', 'Amount (KES)', 'Method', 'Status', 'Date'],
      ...payments.map((p) => [
        p.receiptNumber,
        p.userName,
        p.userEmail,
        p.courseTitle,
        String(p.amountKes),
        p.method,
        p.status,
        p.createdAt.slice(0, 10),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `instructify-cpd-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'courses', label: 'Courses & Lessons', icon: BookOpen },
    { id: 'submissions', label: `Submissions (${submissions.length})`, icon: CheckCircle2 },
    { id: 'learners', label: 'Learners', icon: Users },
    ...(currentUser.role === 'admin'
      ? [
          { id: 'payments' as AdminTab, label: 'Payments', icon: CreditCard },
          { id: 'certificates' as AdminTab, label: 'Certificates', icon: Award },
          { id: 'branding' as AdminTab, label: 'Branding', icon: Palette },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
            {currentUser.role === 'admin' ? 'ADMINISTRATOR PORTAL' : 'INSTRUCTOR STUDIO'}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Academy Management &amp; Analytics
          </h1>
        </div>
        <button type="button" onClick={exportCsvReport} className="btn-outline text-xs">
          <Download className="h-4 w-4" /> Export Excel / CSV Report
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl bg-tealbrand-100 px-4 py-3 text-sm font-semibold text-tealbrand-600">
          {statusMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              tab === id
                ? 'bg-navy-900 text-white'
                : 'border border-surface-border bg-white text-ink-600 hover:bg-royal-50'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Registered Users', value: users.length },
            { label: 'Published Courses', value: courses.filter((c) => c.published).length },
            { label: 'Total Enrolments', value: enrolments.length },
            { label: 'Completed Courses', value: completedCount },
            { label: 'Certificates Issued', value: certificates.length },
            { label: 'Activity Submissions', value: submissions.length },
            { label: 'Verified Revenue', value: `KES ${totalRevenue.toLocaleString()}` },
            {
              label: 'Completion Rate',
              value: `${Math.round((completedCount / Math.max(enrolments.length, 1)) * 100)}%`,
            },
          ].map((k) => (
            <div key={k.label} className="academy-card p-5">
              <p className="text-xs font-semibold text-ink-600">{k.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-navy-900">{k.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* COURSES & LESSON AUTHORING */}
      {tab === 'courses' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {courses.map((c) => (
              <div
                key={c.id}
                className="academy-card flex flex-wrap items-center justify-between gap-4 p-4"
              >
                <div>
                  <p className="text-xs font-bold text-royal-600">{c.pathwayTitle}</p>
                  <h3 className="font-bold text-navy-900">{c.title}</h3>
                  <p className="text-xs text-ink-600">
                    KES {c.priceKes.toLocaleString()} • {c.durationHours} hrs •{' '}
                    {c.modules.reduce((s, m) => s + m.lessons.length, 0)} lessons
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCoursePublish(c.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    c.published
                      ? 'bg-tealbrand-100 text-tealbrand-600'
                      : 'bg-surface-bg text-ink-600'
                  }`}
                >
                  {c.published ? 'Published' : 'Unpublished'}
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddLesson} className="academy-card space-y-3 p-5 lg:col-span-5">
            <h2 className="flex items-center gap-1.5 text-base font-bold text-navy-900">
              <Plus className="h-4 w-4 text-royal-600" /> Quick Lesson Editor (No Code)
            </h2>
            <div>
              <label className="field-label">Select Course</label>
              <select
                value={targetCourseId}
                onChange={(e) => setTargetCourseId(e.target.value)}
                className="field-input"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Lesson Title</label>
              <input
                type="text"
                required
                value={newLessonTitle}
                onChange={(e) => setNewLessonTitle(e.target.value)}
                className="field-input"
                placeholder="e.g. Creating Interactive PowerPoint Visuals"
              />
            </div>
            <div>
              <label className="field-label">Duration (Minutes)</label>
              <input
                type="number"
                min={5}
                max={120}
                value={newLessonDuration}
                onChange={(e) => setNewLessonDuration(Number(e.target.value))}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Lesson Explanation</label>
              <textarea
                rows={3}
                value={newLessonSummary}
                onChange={(e) => setNewLessonSummary(e.target.value)}
                className="field-input"
                placeholder="Short, practical Kenyan classroom explanation..."
              />
            </div>
            <button type="submit" className="btn-primary w-full py-2.5 text-sm">
              Add Lesson to Course
            </button>
          </form>
        </div>
      )}

      {/* PRACTICAL SUBMISSIONS REVIEW */}
      {tab === 'submissions' && (
        <div className="space-y-3">
          {submissions.length === 0 ? (
            <div className="academy-card p-8 text-center text-sm text-ink-600">
              No teacher practical activity submissions yet. Submit an activity in any lesson to
              review it here.
            </div>
          ) : (
            submissions.map((sub) => (
              <div key={sub.id} className="academy-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-navy-900">{sub.userName}</p>
                    <p className="text-xs text-ink-400">
                      Lesson {sub.lessonId} • Submitted {sub.submittedAt.slice(0, 10)}
                    </p>
                  </div>
                  <span className="rounded-full bg-royal-50 px-3 py-1 text-xs font-bold capitalize text-royal-600">
                    {sub.status}
                  </span>
                </div>
                <p className="mt-3 rounded-xl bg-surface-bg p-3 text-sm text-ink-900">
                  {sub.textResponse}
                </p>
                {sub.linkUrl && (
                  <p className="mt-1 text-xs text-royal-600">Link: {sub.linkUrl}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      reviewSubmission(sub.id, 'approved', 90, 'Strong CBC classroom alignment!')
                    }
                    className="btn-secondary py-1.5 text-xs"
                  >
                    Approve (90%)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      reviewSubmission(
                        sub.id,
                        'needs-revision',
                        60,
                        'Please add one differentiated support step.'
                      )
                    }
                    className="btn-outline py-1.5 text-xs"
                  >
                    Request Revision
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* LEARNERS & COMPLIMENTARY ENROLMENT */}
      {tab === 'learners' && (
        <div className="space-y-6">
          {currentUser.role === 'admin' && (
            <div className="academy-card flex flex-wrap items-end gap-3 p-5">
              <div className="min-w-[200px] flex-1">
                <label className="field-label">Grant Complimentary Enrolment To</label>
                <select
                  value={grantUserId}
                  onChange={(e) => setGrantUserId(e.target.value)}
                  className="field-input"
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.fullName} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-[220px] flex-1">
                <label className="field-label">Course</label>
                <select
                  value={grantCourseId}
                  onChange={(e) => setGrantCourseId(e.target.value)}
                  className="field-input"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  const res = issueComplimentaryEnrolment(grantUserId, grantCourseId);
                  setStatusMsg(res.message);
                }}
                className="btn-primary py-2.5 text-xs"
              >
                Grant Access
              </button>
            </div>
          )}

          <div className="academy-card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-surface-divider bg-surface-bg text-xs uppercase text-ink-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">County</th>
                  <th className="px-4 py-3">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-divider">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3 font-semibold text-navy-900">{u.fullName}</td>
                    <td className="px-4 py-3 text-ink-600">{u.email}</td>
                    <td className="px-4 py-3 text-ink-600">{u.county || '—'}</td>
                    <td className="px-4 py-3">
                      {currentUser.role === 'admin' ? (
                        <select
                          value={u.role}
                          onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                          className="rounded-lg border border-surface-border px-2 py-1 text-xs font-semibold capitalize"
                        >
                          <option value="learner">Learner</option>
                          <option value="instructor">Instructor</option>
                          <option value="admin">Admin</option>
                        </select>
                      ) : (
                        <span className="capitalize">{u.role}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PAYMENTS */}
      {tab === 'payments' && (
        <div className="academy-card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-surface-divider bg-surface-bg text-xs uppercase text-ink-600">
              <tr>
                <th className="px-4 py-3">Receipt</th>
                <th className="px-4 py-3">Learner</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-divider">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-navy-900">
                    {p.receiptNumber}
                  </td>
                  <td className="px-4 py-3">{p.userName}</td>
                  <td className="px-4 py-3 text-ink-600">{p.courseTitle}</td>
                  <td className="px-4 py-3 font-bold">KES {p.amountKes.toLocaleString()}</td>
                  <td className="px-4 py-3 uppercase text-xs">{p.method}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-tealbrand-100 px-2.5 py-0.5 text-xs font-bold uppercase text-tealbrand-600">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CERTIFICATES */}
      {tab === 'certificates' && (
        <div className="space-y-3">
          {certificates.map((c) => (
            <div
              key={c.id}
              className="academy-card flex flex-wrap items-center justify-between gap-4 p-4"
            >
              <div>
                <p className="font-mono text-xs font-bold text-royal-600">
                  {c.certificateNumber} • {c.verificationCode}
                </p>
                <p className="font-bold text-navy-900">
                  {c.holderName} — {c.courseTitle}
                </p>
                <p className="text-xs text-ink-600">
                  Status: <strong className="uppercase">{c.status}</strong> • Audit entries:{' '}
                  {c.auditTrail.length}
                </p>
              </div>
              <div className="flex gap-2">
                {c.status === 'valid' ? (
                  <button
                    type="button"
                    onClick={() =>
                      revokeCertificate(c.id, 'Revoked by admin for verification audit.')
                    }
                    className="rounded-xl border border-red-300 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    Revoke
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => reissueCertificate(c.id, c.holderName)}
                    className="btn-secondary py-1.5 text-xs"
                  >
                    Reissue Valid
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BRANDING CUSTOMIZATION */}
      {tab === 'branding' && (
        <div className="academy-card max-w-2xl space-y-4 p-6">
          <h2 className="text-base font-bold text-navy-900">
            Academy Branding &amp; Certificate Signatory Settings
          </h2>
          <div>
            <label className="field-label">Academy Name</label>
            <input
              type="text"
              value={branding.academyName}
              onChange={(e) => updateBranding({ academyName: e.target.value })}
              className="field-input"
            />
          </div>
          <div>
            <label className="field-label">Tagline</label>
            <input
              type="text"
              value={branding.tagline}
              onChange={(e) => updateBranding({ tagline: e.target.value })}
              className="field-input"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">Authorized Signatory Name</label>
              <input
                type="text"
                value={branding.authorizedSignatoryName}
                onChange={(e) => updateBranding({ authorizedSignatoryName: e.target.value })}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Signatory Title</label>
              <input
                type="text"
                value={branding.authorizedSignatoryTitle}
                onChange={(e) => updateBranding({ authorizedSignatoryTitle: e.target.value })}
                className="field-input"
              />
            </div>
          </div>
          <p className="text-xs text-tealbrand-600 font-semibold">
            Changes apply immediately across the academy UI and newly downloaded PDF certificates.
          </p>
        </div>
      )}
    </div>
  );
};
