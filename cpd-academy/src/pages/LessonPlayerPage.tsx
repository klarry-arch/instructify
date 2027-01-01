import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  DownloadCloud,
  FileUp,
  HelpCircle,
  ListChecks,
  PlayCircle,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { KnowledgeQuestion } from '../types/academy';

export const LessonPlayerPage: React.FC = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    currentUser,
    getEnrolment,
    setLastLesson,
    submissions,
    submitActivity,
    completeLesson,
    toggleOfflineLesson,
    attempts,
    recordAssessmentAttempt,
  } = useAcademy();

  const course = courses.find((c) => c.id === courseId);
  const enrolment = course ? getEnrolment(course.id) : undefined;
  const allLessons = useMemo(
    () => (course ? course.modules.flatMap((m) => m.lessons) : []),
    [course]
  );

  const isFinalAssessment = lessonId === 'final-assessment';
  const currentLesson = !isFinalAssessment
    ? allLessons.find((l) => l.id === lessonId) || allLessons[0]
    : undefined;

  // Lesson local UI state
  const [expandedNotes, setExpandedNotes] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [activityText, setActivityText] = useState('');
  const [activityLink, setActivityLink] = useState('');
  const [activityFile, setActivityFile] = useState('');
  const [kcAnswers, setKcAnswers] = useState<Record<string, string>>({});
  const [kcSubmitted, setKcSubmitted] = useState(false);
  const [lessonNotice, setLessonNotice] = useState<{ ok: boolean; text: string } | null>(null);

  // Final Assessment state
  const [finalAnswers, setFinalAnswers] = useState<Record<string, string>>({});
  const [finalResult, setFinalResult] = useState<{
    score: number;
    passed: boolean;
    certCreated?: boolean;
  } | null>(null);

  useEffect(() => {
    if (course && currentLesson && enrolment) {
      setLastLesson(course.id, currentLesson.id);
    }
    setCheckedSteps({});
    setKcAnswers({});
    setKcSubmitted(false);
    setLessonNotice(null);
    setFinalAnswers({});
    setFinalResult(null);
  }, [course?.id, currentLesson?.id, isFinalAssessment]);

  const randomizedFinalQuestions = useMemo<KnowledgeQuestion[]>(() => {
    if (!course) return [];
    const qs = [...course.finalAssessment.questions];
    if (course.finalAssessment.randomizeQuestions) {
      for (let i = qs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [qs[i], qs[j]] = [qs[j], qs[i]];
      }
    }
    return qs;
  }, [course?.id, isFinalAssessment]);

  if (!course) {
    return (
      <div className="academy-card p-8 text-center">
        <p className="font-bold text-navy-900">Course not found.</p>
        <Link to="/courses" className="btn-outline mt-4">
          Back to Courses
        </Link>
      </div>
    );
  }

  if (!enrolment) {
    return (
      <div className="academy-card p-8 text-center">
        <h1 className="text-xl font-bold text-navy-900">Enrolment Required</h1>
        <p className="mt-2 text-sm text-ink-600">
          Please complete payment and enrol in <strong>{course.title}</strong> to access lessons and
          assessments.
        </p>
        <Link to={`/courses/${course.id}`} className="btn-primary mt-5">
          View Course &amp; Enrol
        </Link>
      </div>
    );
  }

  const existingSubmission = currentLesson
    ? submissions.find(
        (s) =>
          s.userId === currentUser?.id &&
          s.lessonId === currentLesson.id &&
          s.activityId === currentLesson.activity.id
      )
    : undefined;

  const isLessonDone = currentLesson
    ? enrolment.completedLessonIds.includes(currentLesson.id)
    : false;
  const isOfflineSaved = currentLesson
    ? enrolment.offlineCachedLessonIds.includes(currentLesson.id)
    : false;

  const currentIdx = currentLesson ? allLessons.findIndex((l) => l.id === currentLesson.id) : -1;
  const nextLesson = currentIdx >= 0 ? allLessons[currentIdx + 1] : undefined;

  const handleActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson) return;
    if (!activityText.trim() && !activityLink.trim() && !activityFile) {
      setLessonNotice({
        ok: false,
        text: 'Provide a written response, shareable link, or file attachment for your practical activity.',
      });
      return;
    }
    submitActivity(course.id, currentLesson.id, currentLesson.activity.id, {
      textResponse: activityText.trim() || 'Submitted via link/attachment.',
      linkUrl: activityLink.trim() || undefined,
      fileName: activityFile || undefined,
    });
    setLessonNotice({
      ok: true,
      text: 'Practical activity submitted! You can now mark this lesson complete.',
    });
  };

  const handleMarkComplete = () => {
    if (!currentLesson) return;
    const res = completeLesson(course.id, currentLesson.id);
    setLessonNotice({ ok: res.ok, text: res.message });
  };

  const courseAttempts = attempts.filter(
    (a) => a.userId === currentUser?.id && a.assessmentId === course.finalAssessment.id
  );
  const attemptsRemaining = Math.max(0, course.finalAssessment.maxAttempts - courseAttempts.length);

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = randomizedFinalQuestions.length;
    let correct = 0;
    randomizedFinalQuestions.forEach((q) => {
      if (
        (finalAnswers[q.id] || '').trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
      ) {
        correct++;
      }
    });
    const score = Math.round((correct / Math.max(total, 1)) * 100);
    const { attempt, certificate } = recordAssessmentAttempt(
      course.id,
      course.finalAssessment.id,
      score,
      course.finalAssessment.passMark
    );
    setFinalResult({
      score: attempt.scorePercent,
      passed: attempt.passed,
      certCreated: Boolean(certificate),
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Course Progress Header */}
      <div className="academy-card flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
        <div className="min-w-0">
          <Link
            to="/my-learning"
            className="inline-flex items-center gap-1 text-xs font-bold text-royal-600 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to My Learning
          </Link>
          <h1 className="mt-1 truncate text-lg font-extrabold text-navy-900">{course.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-36 sm:w-44">
            <div className="flex justify-between text-[11px] font-bold">
              <span className="text-tealbrand-600">{enrolment.progressPercent}%</span>
              <span className="text-ink-400">
                {enrolment.completedLessonIds.length}/{allLessons.length} lessons
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-divider">
              <div
                className="h-full rounded-full bg-tealbrand-500 transition-all"
                style={{ width: `${enrolment.progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Curriculum Sidebar */}
        <aside className="space-y-3 lg:col-span-4">
          <div className="academy-card p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-royal-600">
              Course Outline
            </p>
            <div className="mt-3 space-y-4">
              {course.modules.map((mod) => (
                <div key={mod.id}>
                  <p className="text-xs font-extrabold text-navy-900">{mod.title}</p>
                  <div className="mt-2 space-y-1.5">
                    {mod.lessons.map((les) => {
                      const active = !isFinalAssessment && currentLesson?.id === les.id;
                      const done = enrolment.completedLessonIds.includes(les.id);
                      return (
                        <Link
                          key={les.id}
                          to={`/learn/${course.id}/${les.id}`}
                          className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                            active
                              ? 'bg-royal-50 text-royal-600 ring-1 ring-royal-600/30'
                              : 'text-ink-600 hover:bg-surface-bg'
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              done ? 'text-tealbrand-500' : 'text-ink-400/50'
                            }`}
                          />
                          <span className="flex-1">{les.title}</span>
                          <span className="text-[11px] text-ink-400">{les.durationMinutes}m</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="border-t border-surface-divider pt-3">
                <Link
                  to={`/learn/${course.id}/final-assessment`}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                    isFinalAssessment
                      ? 'bg-gold-500 text-ink-900'
                      : 'bg-royal-50 text-navy-900 hover:bg-royal-100'
                  }`}
                >
                  <Award className="h-4 w-4" />
                  <span>Final Competency Assessment</span>
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Lesson / Assessment Pane */}
        <div className="space-y-6 lg:col-span-8">
          {isFinalAssessment ? (
            <div className="academy-card p-6 sm:p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-ink-900">
                <Award className="h-3.5 w-3.5" /> Final Assessment • Pass Mark:{' '}
                {course.finalAssessment.passMark}%
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-navy-900">
                {course.finalAssessment.title}
              </h2>
              <p className="mt-1 text-sm text-ink-600">
                Attempts used: {courseAttempts.length} of {course.finalAssessment.maxAttempts}.
                Questions are randomized per attempt. Pass with at least{' '}
                {course.finalAssessment.passMark}% and complete all lessons to automatically earn
                your PDF certificate.
              </p>

              {finalResult && (
                <div
                  className={`mt-5 rounded-2xl p-4 ${
                    finalResult.passed
                      ? 'bg-tealbrand-100 text-tealbrand-600'
                      : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                  }`}
                >
                  <p className="text-base font-extrabold">
                    Score: {finalResult.score}% —{' '}
                    {finalResult.passed ? 'Passed!' : 'Not yet passed'}
                  </p>
                  <p className="mt-1 text-xs">
                    {finalResult.passed
                      ? finalResult.certCreated
                        ? 'Your Instructify CPD Academy Certificate of Completion has been automatically generated!'
                        : 'Great work! Ensure all course lessons are marked complete to unlock your PDF certificate.'
                      : 'Review the lessons and retry while attempts remain.'}
                  </p>
                  {finalResult.passed && (
                    <Link to="/certificates" className="btn-primary mt-3 py-2 text-xs">
                      View My Certificates <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )}

              {attemptsRemaining > 0 ? (
                <form onSubmit={handleFinalSubmit} className="mt-6 space-y-5">
                  {randomizedFinalQuestions.map((q, idx) => (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-surface-border bg-surface-bg p-4"
                    >
                      <p className="text-sm font-bold text-navy-900">
                        {idx + 1}. {q.prompt}
                      </p>
                      <div className="mt-3 space-y-2">
                        {q.options?.map((opt) => (
                          <label
                            key={opt}
                            className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm text-ink-900 ring-1 ring-surface-border hover:ring-royal-600"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              required
                              value={opt}
                              checked={finalAnswers[q.id] === opt}
                              onChange={() => setFinalAnswers((p) => ({ ...p, [q.id]: opt }))}
                              className="h-4 w-4 accent-royal-600"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button type="submit" className="btn-primary">
                    Submit Final Assessment
                  </button>
                </form>
              ) : (
                <p className="mt-5 rounded-xl bg-surface-bg p-4 text-sm text-ink-600">
                  You have used all {course.finalAssessment.maxAttempts} attempts for this
                  assessment. Contact your instructor for a retake reset.
                </p>
              )}
            </div>
          ) : (
            currentLesson && (
              <>
                {/* 5-Stage Progress Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-navy-900 px-4 py-3 text-xs font-bold text-white">
                  <div className="flex flex-wrap items-center gap-2">
                    {['1. LEARN', '2. WATCH', '3. PRACTISE', '4. ASSESS', '5. APPLY'].map((st) => (
                      <span key={st} className="rounded-lg bg-white/10 px-2.5 py-1 text-gold-500">
                        {st}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleOfflineLesson(course.id, currentLesson.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      isOfflineSaved
                        ? 'bg-tealbrand-500 text-white'
                        : 'bg-white/15 text-royal-100 hover:bg-white/25'
                    }`}
                  >
                    <DownloadCloud className="h-3.5 w-3.5" />
                    {isOfflineSaved ? 'Saved Offline' : 'Save for Offline'}
                  </button>
                </div>

                {/* Section 1: Lesson Introduction */}
                <section className="academy-card p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-royal-600">
                    <span className="inline-flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1">
                      <Clock className="h-3.5 w-3.5" /> {currentLesson.durationMinutes} mins
                    </span>
                    {isLessonDone && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-tealbrand-100 px-3 py-1 text-tealbrand-600">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-navy-900">
                    {currentLesson.title}
                  </h2>

                  <div className="mt-4 grid gap-4 rounded-2xl bg-surface-bg p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                        Learning Outcomes
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-ink-600">
                        {currentLesson.learningOutcomes.map((o) => (
                          <li key={o} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tealbrand-500" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3 text-xs">
                      <div>
                        <p className="font-bold uppercase tracking-wider text-navy-900">
                          Required Digital Tools
                        </p>
                        <p className="mt-1 text-ink-600">{currentLesson.requiredTools.join(' • ')}</p>
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-wider text-navy-900">
                          Prerequisites
                        </p>
                        <p className="mt-1 text-ink-600">{currentLesson.prerequisites}</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 2: LEARN */}
                <section className="academy-card space-y-4 p-6">
                  <div className="flex items-center gap-2 text-royal-600">
                    <BookOpen className="h-5 w-5" />
                    <h3 className="text-lg font-extrabold text-navy-900">Stage 1: Learn</h3>
                  </div>
                  {currentLesson.learnSections.map((sec, idx) => (
                    <div key={sec.heading} className="space-y-2.5">
                      <h4 className="text-base font-bold text-navy-900">{sec.heading}</h4>
                      <p className="text-[15px] leading-relaxed text-ink-600">{sec.body}</p>
                      {sec.keyTakeaway && (
                        <div className="rounded-xl border-l-4 border-gold-500 bg-gold-100/40 px-4 py-3 text-sm font-medium text-ink-900">
                          <strong>Key Takeaway:</strong> {sec.keyTakeaway}
                        </div>
                      )}
                      {sec.expandableNote && (
                        <div className="rounded-xl border border-royal-100 bg-royal-50/70">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedNotes((p) => ({ ...p, [idx]: !p[idx] }))
                            }
                            className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-bold text-navy-800"
                          >
                            <span>{sec.expandableNote.title}</span>
                            {expandedNotes[idx] ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                          {expandedNotes[idx] && (
                            <p className="border-t border-royal-100 px-4 py-3 text-xs leading-relaxed text-ink-600">
                              {sec.expandableNote.content}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </section>

                {/* Section 3: WATCH / Step-by-Step Demonstration */}
                <section className="academy-card space-y-4 p-6">
                  <div className="flex items-center gap-2 text-royal-600">
                    <PlayCircle className="h-5 w-5" />
                    <h3 className="text-lg font-extrabold text-navy-900">
                      Stage 2: Watch — Step-by-Step Demonstration
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-navy-900">{currentLesson.demoTitle}</p>
                  <p className="text-xs text-ink-600">{currentLesson.demoVideoCaption}</p>

                  <ol className="space-y-2.5">
                    {currentLesson.demoSteps.map((step) => (
                      <li
                        key={step.stepNumber}
                        className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                          checkedSteps[step.stepNumber]
                            ? 'border-tealbrand-500/40 bg-tealbrand-100/40'
                            : 'border-surface-border bg-surface-bg'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(checkedSteps[step.stepNumber])}
                          onChange={() =>
                            setCheckedSteps((p) => ({
                              ...p,
                              [step.stepNumber]: !p[step.stepNumber],
                            }))
                          }
                          aria-label={`Mark step ${step.stepNumber} practiced`}
                          className="mt-1 h-4 w-4 accent-tealbrand-600"
                        />
                        <div className="text-sm">
                          <p className="font-bold text-navy-900">
                            Step {step.stepNumber}: {step.title}
                          </p>
                          <p className="mt-0.5 text-ink-600">{step.instruction}</p>
                          {step.tip && (
                            <p className="mt-1 text-xs font-medium text-royal-600">
                              Tip: {step.tip}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Section 4: PRACTISE / Try It Yourself */}
                <section className="academy-card space-y-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-royal-600">
                      <Wrench className="h-5 w-5" />
                      <h3 className="text-lg font-extrabold text-navy-900">
                        Stage 3: Practise — Try It Yourself
                      </h3>
                    </div>
                    {existingSubmission && (
                      <span className="rounded-full bg-tealbrand-100 px-3 py-1 text-xs font-bold text-tealbrand-600">
                        Submitted ({existingSubmission.status})
                      </span>
                    )}
                  </div>

                  <div className="rounded-2xl bg-royal-50 p-4">
                    <p className="text-sm font-bold text-navy-900">
                      Activity: {currentLesson.activity.title}
                    </p>
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-600">
                      {currentLesson.activity.instructions.map((ins) => (
                        <li key={ins}>{ins}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-xs font-bold text-navy-800">
                      Evaluation Rubric: {currentLesson.activity.rubricCriteria.join(' • ')}
                    </p>
                  </div>

                  <form onSubmit={handleActivitySubmit} className="space-y-3">
                    <div>
                      <label htmlFor="act-text" className="field-label">
                        Your Practical Response / Classroom Artefact *
                      </label>
                      <textarea
                        id="act-text"
                        rows={4}
                        value={activityText}
                        onChange={(e) => setActivityText(e.target.value)}
                        className="field-input"
                        placeholder={
                          existingSubmission?.textResponse ||
                          'Describe or paste your completed practical activity here...'
                        }
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="act-link" className="field-label">
                          Shareable Link (Optional — Forms / OneDrive)
                        </label>
                        <input
                          id="act-link"
                          type="url"
                          value={activityLink}
                          onChange={(e) => setActivityLink(e.target.value)}
                          className="field-input"
                          placeholder="https://forms.office.com/..."
                        />
                      </div>
                      <div>
                        <label htmlFor="act-file" className="field-label">
                          Screenshot / File Attachment (Optional)
                        </label>
                        <label className="field-input flex cursor-pointer items-center gap-2 text-xs text-ink-600">
                          <FileUp className="h-4 w-4 text-royal-600" />
                          <span className="truncate">{activityFile || 'Choose image or PDF'}</span>
                          <input
                            id="act-file"
                            type="file"
                            className="hidden"
                            onChange={(e) => setActivityFile(e.target.files?.[0]?.name || '')}
                          />
                        </label>
                      </div>
                    </div>
                    <button type="submit" className="btn-secondary text-sm">
                      {existingSubmission ? 'Update Activity Submission' : 'Submit Practical Activity'}
                    </button>
                  </form>
                </section>

                {/* Section 5: ASSESS / Knowledge Check */}
                <section className="academy-card space-y-4 p-6">
                  <div className="flex items-center gap-2 text-royal-600">
                    <HelpCircle className="h-5 w-5" />
                    <h3 className="text-lg font-extrabold text-navy-900">
                      Stage 4: Assess — Knowledge Check
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {currentLesson.knowledgeCheck.map((q, idx) => {
                      const userVal = (kcAnswers[q.id] || '').trim();
                      const isCorrect =
                        userVal.toLowerCase() === q.correctAnswer.trim().toLowerCase();
                      return (
                        <div
                          key={q.id}
                          className="rounded-2xl border border-surface-border bg-surface-bg p-4"
                        >
                          <p className="text-sm font-bold text-navy-900">
                            {idx + 1}. {q.prompt}
                          </p>
                          {q.type === 'fill-blank' || q.type === 'short-answer' ? (
                            <input
                              type="text"
                              value={kcAnswers[q.id] || ''}
                              onChange={(e) =>
                                setKcAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                              }
                              className="field-input mt-2.5"
                              placeholder="Type your answer..."
                            />
                          ) : (
                            <div className="mt-2.5 space-y-2">
                              {q.options?.map((opt) => (
                                <label
                                  key={opt}
                                  className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-surface-border"
                                >
                                  <input
                                    type="radio"
                                    name={q.id}
                                    value={opt}
                                    checked={kcAnswers[q.id] === opt}
                                    onChange={() =>
                                      setKcAnswers((p) => ({ ...p, [q.id]: opt }))
                                    }
                                    className="h-4 w-4 accent-royal-600"
                                  />
                                  <span>{opt}</span>
                                </label>
                              ))}
                            </div>
                          )}

                          {kcSubmitted && (
                            <p
                              className={`mt-2.5 rounded-lg px-3 py-2 text-xs font-semibold ${
                                isCorrect
                                  ? 'bg-tealbrand-100 text-tealbrand-600'
                                  : 'bg-amber-50 text-amber-900'
                              }`}
                            >
                              {isCorrect ? 'Correct! ' : `Correct Answer: ${q.correctAnswer}. `}
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setKcSubmitted(true)}
                    className="btn-outline text-sm"
                  >
                    <ListChecks className="h-4 w-4" /> Check My Answers
                  </button>
                </section>

                {/* Section 6 & 7: APPLY / Summary & Mark Lesson Complete */}
                <section className="academy-card space-y-4 p-6">
                  <div className="flex items-center gap-2 text-royal-600">
                    <Sparkles className="h-5 w-5" />
                    <h3 className="text-lg font-extrabold text-navy-900">
                      Stage 5: Apply — Summary &amp; Classroom Action
                    </h3>
                  </div>

                  <ul className="space-y-1.5 text-sm text-ink-600">
                    {currentLesson.summary.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealbrand-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl bg-navy-900 p-4 text-sm text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-500">
                      Classroom Application Challenge
                    </p>
                    <p className="mt-1 text-royal-100">
                      {currentLesson.summary.classroomApplication}
                    </p>
                  </div>

                  {lessonNotice && (
                    <div
                      className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                        lessonNotice.ok
                          ? 'bg-tealbrand-100 text-tealbrand-600'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {lessonNotice.text}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-surface-divider pt-4">
                    <button
                      type="button"
                      onClick={handleMarkComplete}
                      className={isLessonDone ? 'btn-outline text-sm' : 'btn-primary text-sm'}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {isLessonDone ? 'Lesson Completed' : 'Mark Lesson Complete'}
                    </button>

                    {nextLesson ? (
                      <button
                        type="button"
                        onClick={() => navigate(`/learn/${course.id}/${nextLesson.id}`)}
                        className="btn-secondary text-sm"
                      >
                        Next Lesson <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate(`/learn/${course.id}/final-assessment`)}
                        className="btn-secondary text-sm"
                      >
                        Take Final Assessment <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </section>
              </>
            )
          )}
        </div>
      </div>
    </div>
  );
};
