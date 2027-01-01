import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ActivitySubmission,
  AppNotification,
  AssessmentAttempt,
  CertificateRecord,
  Course,
  Enrolment,
  Lesson,
  PaymentTransaction,
  PlatformBranding,
  UserProfile,
  UserRole,
} from '../types/academy';
import {
  DEFAULT_BRANDING,
  FLAGSHIP_COURSES,
  SEED_CERTIFICATES,
  SEED_ENROLMENTS,
  SEED_NOTIFICATIONS,
  SEED_PAYMENTS,
  SEED_USERS,
} from '../data/flagshipCourses';
import { allowDemoMode, apiBaseUrl, isFirebaseConfigured } from '../lib/firebase';

const STORAGE_KEY = 'instructify_cpd_academy_state_v1';

interface PersistedState {
  users: UserProfile[];
  currentUserId: string | null;
  courses: Course[];
  enrolments: Enrolment[];
  submissions: ActivitySubmission[];
  attempts: AssessmentAttempt[];
  payments: PaymentTransaction[];
  certificates: CertificateRecord[];
  notifications: AppNotification[];
  branding: PlatformBranding;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.courses) && parsed.courses.length > 0) {
        // Migrate legacy .png course thumbnails to updated .jpg photos automatically
        parsed.courses = parsed.courses.map((c) => ({
          ...c,
          thumbnail: c.thumbnail.replace(/\/images\/course-(digital|ict|ai)\.png$/i, '/images/course-$1.jpg'),
        }));
        return parsed;
      }
    }
  } catch {
    // ignore corrupted local storage and fall back to seed
  }
  return {
    users: SEED_USERS,
    currentUserId: null,
    courses: FLAGSHIP_COURSES,
    enrolments: SEED_ENROLMENTS,
    submissions: [],
    attempts: [],
    payments: SEED_PAYMENTS,
    certificates: SEED_CERTIFICATES,
    notifications: SEED_NOTIFICATIONS,
    branding: DEFAULT_BRANDING,
  };
}

interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  school?: string;
  county?: string;
  teachingLevel?: string;
  role?: UserRole;
}

interface PaymentResult {
  ok: boolean;
  message: string;
  transaction?: PaymentTransaction;
}

interface AcademyContextValue {
  isOnline: boolean;
  isDemoMode: boolean;
  currentUser: UserProfile | null;
  users: UserProfile[];
  courses: Course[];
  enrolments: Enrolment[];
  submissions: ActivitySubmission[];
  attempts: AssessmentAttempt[];
  payments: PaymentTransaction[];
  certificates: CertificateRecord[];
  notifications: AppNotification[];
  branding: PlatformBranding;
  // Auth
  login: (email: string, password: string) => { ok: boolean; message: string };
  loginAsDemoRole: (role: UserRole) => void;
  register: (input: RegisterInput) => { ok: boolean; message: string };
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  // Learning & Progress
  getEnrolment: (courseId: string, userId?: string) => Enrolment | undefined;
  setLastLesson: (courseId: string, lessonId: string) => void;
  submitActivity: (
    courseId: string,
    lessonId: string,
    activityId: string,
    payload: { textResponse: string; linkUrl?: string; fileName?: string }
  ) => ActivitySubmission;
  completeLesson: (courseId: string, lessonId: string) => { ok: boolean; message: string };
  toggleOfflineLesson: (courseId: string, lessonId: string) => void;
  recordAssessmentAttempt: (
    courseId: string,
    assessmentId: string,
    scorePercent: number,
    passMark: number
  ) => { attempt: AssessmentAttempt; certificate?: CertificateRecord };
  // Payments
  initiateCoursePayment: (
    courseId: string,
    method: 'mpesa-stk' | 'card',
    phoneOrCard: string
  ) => Promise<PaymentResult>;
  issueComplimentaryEnrolment: (userId: string, courseId: string) => { ok: boolean; message: string };
  // Certificates
  findCertificateByCode: (code: string) => CertificateRecord | undefined;
  revokeCertificate: (certificateId: string, reason: string) => void;
  reissueCertificate: (certificateId: string, correctedName: string) => void;
  // Instructor & Admin
  reviewSubmission: (
    submissionId: string,
    status: 'approved' | 'needs-revision',
    rubricScore: number,
    feedback: string
  ) => void;
  saveCourse: (course: Course) => void;
  addLessonToModule: (courseId: string, moduleId: string, lesson: Lesson) => void;
  toggleCoursePublish: (courseId: string) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  updateBranding: (patch: Partial<PlatformBranding>) => void;
  markNotificationRead: (notificationId: string) => void;
  resetDemoData: () => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function getAllLessonIds(course: Course): string[] {
  return course.modules.flatMap((m) => m.lessons.map((l) => l.id));
}

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) || null,
    [state.users, state.currentUserId]
  );

  const pushNotification = (
    userId: string,
    title: string,
    message: string,
    type: AppNotification['type']
  ): AppNotification => ({
    id: makeId('not'),
    userId,
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  });

  const login = (email: string, password: string) => {
    if (!email.trim() || password.trim().length < 4) {
      return { ok: false, message: 'Enter a valid email and password (at least 4 characters).' };
    }
    const found = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      return {
        ok: false,
        message: 'No account found with that email. Register below or use a Demo Account.',
      };
    }
    setState((prev) => ({ ...prev, currentUserId: found.id }));
    return { ok: true, message: `Welcome back, ${found.fullName}!` };
  };

  const loginAsDemoRole = (role: UserRole) => {
    const match = state.users.find((u) => u.role === role) || state.users[0];
    if (match) {
      setState((prev) => ({ ...prev, currentUserId: match.id }));
    }
  };

  const register = (input: RegisterInput) => {
    const normalizedEmail = input.email.trim().toLowerCase();
    if (!input.fullName.trim() || !normalizedEmail || !input.phone.trim()) {
      return { ok: false, message: 'Full name, email, and phone number are required.' };
    }
    if (input.password.length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters.' };
    }
    if (state.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists. Please sign in.' };
    }
    const newUser: UserProfile = {
      id: makeId('usr'),
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      phone: input.phone.trim(),
      role: input.role || 'learner',
      school: input.school?.trim() || undefined,
      county: input.county || undefined,
      teachingLevel: input.teachingLevel || undefined,
      emailVerified: true,
      registeredAt: new Date().toISOString(),
      notificationPrefs: { enrolment: true, reminders: true, certificates: true, emailDigest: true },
    };
    const welcomeNote = pushNotification(
      newUser.id,
      'Account Created — Welcome!',
      'Explore our 3 flagship CPD courses and start building practical digital teaching skills.',
      'enrolment'
    );
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUserId: newUser.id,
      notifications: [welcomeNote, ...prev.notifications],
    }));
    return { ok: true, message: 'Registration successful!' };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)),
    }));
  };

  const getEnrolment = (courseId: string, userId?: string) => {
    const uid = userId || currentUser?.id;
    if (!uid) return undefined;
    return state.enrolments.find((e) => e.userId === uid && e.courseId === courseId);
  };

  const setLastLesson = (courseId: string, lessonId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      enrolments: prev.enrolments.map((e) =>
        e.userId === currentUser.id && e.courseId === courseId ? { ...e, lastLessonId: lessonId } : e
      ),
    }));
  };

  const submitActivity = (
    courseId: string,
    lessonId: string,
    activityId: string,
    payload: { textResponse: string; linkUrl?: string; fileName?: string }
  ): ActivitySubmission => {
    const sub: ActivitySubmission = {
      id: makeId('sub'),
      userId: currentUser?.id || 'guest',
      userName: currentUser?.fullName || 'Guest Educator',
      courseId,
      lessonId,
      activityId,
      textResponse: payload.textResponse,
      linkUrl: payload.linkUrl,
      fileName: payload.fileName,
      submittedAt: new Date().toISOString(),
      status: 'submitted',
    };
    setState((prev) => ({
      ...prev,
      submissions: [
        sub,
        ...prev.submissions.filter(
          (s) => !(s.userId === sub.userId && s.lessonId === lessonId && s.activityId === activityId)
        ),
      ],
    }));
    return sub;
  };

  const maybeIssueCertificate = (
    prev: PersistedState,
    user: UserProfile,
    course: Course,
    updatedEnrolments: Enrolment[],
    updatedAttempts: AssessmentAttempt[]
  ): { certificates: CertificateRecord[]; notifications: AppNotification[]; created?: CertificateRecord } => {
    const existing = prev.certificates.find(
      (c) => c.userId === user.id && c.courseId === course.id && c.status === 'valid'
    );
    if (existing) return { certificates: prev.certificates, notifications: prev.notifications };

    const enr = updatedEnrolments.find((e) => e.userId === user.id && e.courseId === course.id);
    const allLessons = getAllLessonIds(course);
    const allLessonsDone = allLessons.every((id) => enr?.completedLessonIds.includes(id));
    const passedFinal = updatedAttempts.some(
      (a) => a.userId === user.id && a.courseId === course.id && a.passed
    );

    if (!allLessonsDone || !passedFinal) {
      return { certificates: prev.certificates, notifications: prev.notifications };
    }

    const codeSuffix = Math.random().toString(36).slice(2, 8).toUpperCase();
    const numSeq = String(prev.certificates.length + 413).padStart(5, '0');
    const created: CertificateRecord = {
      id: makeId('cert'),
      certificateNumber: `ICPD-2026-${numSeq}`,
      verificationCode: `ICPD-VER-${codeSuffix}`,
      userId: user.id,
      holderName: user.fullName,
      courseId: course.id,
      courseTitle: course.title,
      learningHours: course.durationHours,
      completionDate: new Date().toISOString().slice(0, 10),
      status: 'valid',
      issuedAt: new Date().toISOString(),
      auditTrail: [
        {
          action: 'ISSUED',
          actor: 'System Auto-Certification Engine',
          timestamp: new Date().toISOString(),
          note: 'All compulsory lessons, activities, and final assessment completed.',
        },
      ],
    };

    const certNote = pushNotification(
      user.id,
      'Certificate Earned!',
      `Congratulations! Your Instructify CPD Academy Certificate of Completion for "${course.title}" is ready to download.`,
      'certificate'
    );

    return {
      certificates: [created, ...prev.certificates],
      notifications: [certNote, ...prev.notifications],
      created,
    };
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    if (!currentUser) return { ok: false, message: 'Sign in to track progress.' };
    const course = state.courses.find((c) => c.id === courseId);
    const enr = getEnrolment(courseId);
    if (!course || !enr) return { ok: false, message: 'Enrol in this course first.' };

    const lesson = course.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
    if (lesson?.activity.required) {
      const hasSubmission = state.submissions.some(
        (s) => s.userId === currentUser.id && s.lessonId === lessonId
      );
      if (!hasSubmission) {
        return {
          ok: false,
          message: 'Complete and submit the "Try It Yourself" practical activity before marking this lesson complete.',
        };
      }
    }

    const allLessonIds = getAllLessonIds(course);
    setState((prev) => {
      const updatedEnrolments = prev.enrolments.map((e) => {
        if (e.userId !== currentUser.id || e.courseId !== courseId) return e;
        const completed = Array.from(new Set([...e.completedLessonIds, lessonId]));
        const progressPercent = Math.round((completed.length / Math.max(allLessonIds.length, 1)) * 100);
        const passedFinal = prev.attempts.some(
          (a) => a.userId === currentUser.id && a.courseId === courseId && a.passed
        );
        const isComplete = completed.length >= allLessonIds.length && passedFinal;
        return {
          ...e,
          completedLessonIds: completed,
          lastLessonId: lessonId,
          progressPercent,
          completionStatus: isComplete ? ('completed' as const) : ('in-progress' as const),
          completedAt: isComplete ? new Date().toISOString() : e.completedAt,
        };
      });

      const certUpdate = maybeIssueCertificate(
        prev,
        currentUser,
        course,
        updatedEnrolments,
        prev.attempts
      );

      return {
        ...prev,
        enrolments: updatedEnrolments,
        certificates: certUpdate.certificates,
        notifications: certUpdate.notifications,
      };
    });

    return { ok: true, message: 'Lesson marked complete!' };
  };

  const toggleOfflineLesson = (courseId: string, lessonId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      enrolments: prev.enrolments.map((e) => {
        if (e.userId !== currentUser.id || e.courseId !== courseId) return e;
        const exists = e.offlineCachedLessonIds.includes(lessonId);
        return {
          ...e,
          offlineCachedLessonIds: exists
            ? e.offlineCachedLessonIds.filter((id) => id !== lessonId)
            : [...e.offlineCachedLessonIds, lessonId],
        };
      }),
    }));
  };

  const recordAssessmentAttempt = (
    courseId: string,
    assessmentId: string,
    scorePercent: number,
    passMark: number
  ) => {
    const uid = currentUser?.id || 'guest';
    const priorCount = state.attempts.filter(
      (a) => a.userId === uid && a.assessmentId === assessmentId
    ).length;
    const passed = scorePercent >= passMark;
    const attempt: AssessmentAttempt = {
      id: makeId('att'),
      userId: uid,
      courseId,
      assessmentId,
      scorePercent,
      passed,
      attemptNumber: priorCount + 1,
      completedAt: new Date().toISOString(),
    };

    let createdCert: CertificateRecord | undefined;
    const course = state.courses.find((c) => c.id === courseId);

    setState((prev) => {
      const updatedAttempts = [attempt, ...prev.attempts];
      let updatedEnrolments = prev.enrolments;
      let nextCerts = prev.certificates;
      let nextNotes = prev.notifications;

      if (currentUser && course) {
        const allLessonIds = getAllLessonIds(course);
        updatedEnrolments = prev.enrolments.map((e) => {
          if (e.userId !== currentUser.id || e.courseId !== courseId) return e;
          const allLessonsDone = allLessonIds.every((id) => e.completedLessonIds.includes(id));
          const isComplete = allLessonsDone && passed;
          return {
            ...e,
            completionStatus: isComplete ? ('completed' as const) : e.completionStatus,
            completedAt: isComplete ? new Date().toISOString() : e.completedAt,
          };
        });

        const assessmentNote = pushNotification(
          currentUser.id,
          passed ? 'Assessment Passed!' : 'Assessment Attempt Recorded',
          `You scored ${scorePercent}% on ${course.finalAssessment.title}. ${
            passed ? 'Great competency mastery!' : `Pass mark is ${passMark}%. You may review lessons and retry.`
          }`,
          'assessment'
        );

        const certRes = maybeIssueCertificate(
          { ...prev, notifications: [assessmentNote, ...prev.notifications] },
          currentUser,
          course,
          updatedEnrolments,
          updatedAttempts
        );
        nextCerts = certRes.certificates;
        nextNotes = certRes.notifications;
        createdCert = certRes.created;
      }

      return {
        ...prev,
        attempts: updatedAttempts,
        enrolments: updatedEnrolments,
        certificates: nextCerts,
        notifications: nextNotes,
      };
    });

    return { attempt, certificate: createdCert };
  };

  const initiateCoursePayment = async (
    courseId: string,
    method: 'mpesa-stk' | 'card',
    phoneOrCard: string
  ): Promise<PaymentResult> => {
    if (!currentUser) {
      return { ok: false, message: 'Please sign in before enrolling in a course.' };
    }
    if (!isOnline) {
      return { ok: false, message: 'Internet connectivity is required to process and verify payments.' };
    }
    const course = state.courses.find((c) => c.id === courseId);
    if (!course) return { ok: false, message: 'Course not found.' };
    if (getEnrolment(courseId)) {
      return { ok: false, message: 'You are already enrolled in this course.' };
    }

    // Production Path: Call Firebase Cloud Function for server-side verification
    if (apiBaseUrl && isFirebaseConfigured) {
      try {
        const res = await fetch(`${apiBaseUrl}/payments/initiate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: currentUser.id,
            courseId: course.id,
            method,
            phoneOrCard,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.verified) {
          return {
            ok: false,
            message:
              data.message ||
              'Payment initiated — awaiting server-side M-Pesa confirmation. Access unlocks automatically once confirmed.',
          };
        }
        // Only unlock after backend explicitly returns verified=true
      } catch {
        return {
          ok: false,
          message: 'Unable to reach payment verification server. Please retry when connected.',
        };
      }
    } else if (!allowDemoMode) {
      return {
        ok: false,
        message: 'Live payment verification server is not configured. Simulated payments are disabled in production.',
      };
    }

    // Explicit Local Demo Sandbox Mode (never active when VITE_ALLOW_DEMO_MODE=false)
    await new Promise((r) => setTimeout(r, 950));
    const txId = makeId('pay');
    const receiptNumber = `INS-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    const masked =
      method === 'mpesa-stk'
        ? phoneOrCard.replace(/(\+?254\d{3}|\d{4})\d{3}(\d{3})/, '$1***$2')
        : `•••• •••• •••• ${phoneOrCard.slice(-4) || '4242'}`;

    const tx: PaymentTransaction = {
      id: txId,
      receiptNumber,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      courseId: course.id,
      courseTitle: course.title,
      amountKes: course.priceKes,
      method,
      phoneOrMaskedCard: masked,
      status: 'verified',
      mpesaCheckoutRequestId: method === 'mpesa-stk' ? `ws_CO_${Date.now()}` : undefined,
      mode: apiBaseUrl && isFirebaseConfigured ? 'live-server-verified' : 'demo-sandbox',
      createdAt: new Date().toISOString(),
    };

    const firstLessonId = course.modules[0]?.lessons[0]?.id;
    const newEnrolment: Enrolment = {
      id: makeId('enr'),
      userId: currentUser.id,
      courseId: course.id,
      enrolledAt: new Date().toISOString(),
      paymentStatus: 'verified',
      paymentTransactionId: tx.id,
      completedLessonIds: [],
      lastLessonId: firstLessonId,
      progressPercent: 0,
      completionStatus: 'in-progress',
      offlineCachedLessonIds: [],
    };

    const note = pushNotification(
      currentUser.id,
      'Enrolment Confirmed',
      `Payment ${receiptNumber} (KES ${course.priceKes.toLocaleString()}) verified. "${course.title}" is now unlocked in My Learning.`,
      'enrolment'
    );

    setState((prev) => ({
      ...prev,
      payments: [tx, ...prev.payments],
      enrolments: [newEnrolment, ...prev.enrolments],
      notifications: [note, ...prev.notifications],
    }));

    return { ok: true, message: `Payment verified! Receipt ${receiptNumber} issued.`, transaction: tx };
  };

  const issueComplimentaryEnrolment = (userId: string, courseId: string) => {
    const user = state.users.find((u) => u.id === userId);
    const course = state.courses.find((c) => c.id === courseId);
    if (!user || !course) return { ok: false, message: 'User or course not found.' };
    if (state.enrolments.some((e) => e.userId === userId && e.courseId === courseId)) {
      return { ok: false, message: 'Learner is already enrolled in this course.' };
    }
    const tx: PaymentTransaction = {
      id: makeId('pay'),
      receiptNumber: `COMP-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      userId: user.id,
      userName: user.fullName,
      userEmail: user.email,
      courseId: course.id,
      courseTitle: course.title,
      amountKes: 0,
      method: 'complimentary',
      phoneOrMaskedCard: 'Admin Grant',
      status: 'verified',
      mode: 'demo-sandbox',
      createdAt: new Date().toISOString(),
    };
    const newEnr: Enrolment = {
      id: makeId('enr'),
      userId: user.id,
      courseId: course.id,
      enrolledAt: new Date().toISOString(),
      paymentStatus: 'complimentary',
      paymentTransactionId: tx.id,
      completedLessonIds: [],
      lastLessonId: course.modules[0]?.lessons[0]?.id,
      progressPercent: 0,
      completionStatus: 'in-progress',
      offlineCachedLessonIds: [],
    };
    const note = pushNotification(
      user.id,
      'Complimentary Course Access Granted',
      `An administrator enrolled you in "${course.title}". Start learning anytime under My Learning.`,
      'enrolment'
    );
    setState((prev) => ({
      ...prev,
      payments: [tx, ...prev.payments],
      enrolments: [newEnr, ...prev.enrolments],
      notifications: [note, ...prev.notifications],
    }));
    return { ok: true, message: `Complimentary access granted to ${user.fullName}.` };
  };

  const findCertificateByCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    return state.certificates.find(
      (c) => c.verificationCode.toUpperCase() === clean || c.certificateNumber.toUpperCase() === clean
    );
  };

  const revokeCertificate = (certificateId: string, reason: string) => {
    setState((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) =>
        c.id === certificateId
          ? {
              ...c,
              status: 'revoked',
              revokedReason: reason || 'Revoked by administrator.',
              auditTrail: [
                ...c.auditTrail,
                {
                  action: 'REVOKED',
                  actor: currentUser?.fullName || 'Administrator',
                  timestamp: new Date().toISOString(),
                  note: reason,
                },
              ],
            }
          : c
      ),
    }));
  };

  const reissueCertificate = (certificateId: string, correctedName: string) => {
    setState((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) =>
        c.id === certificateId
          ? {
              ...c,
              holderName: correctedName.trim() || c.holderName,
              status: 'valid',
              revokedReason: undefined,
              auditTrail: [
                ...c.auditTrail,
                {
                  action: 'REISSUED',
                  actor: currentUser?.fullName || 'Administrator',
                  timestamp: new Date().toISOString(),
                  note: `Reissued to "${correctedName.trim() || c.holderName}".`,
                },
              ],
            }
          : c
      ),
    }));
  };

  const reviewSubmission = (
    submissionId: string,
    status: 'approved' | 'needs-revision',
    rubricScore: number,
    feedback: string
  ) => {
    setState((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === submissionId
          ? { ...s, status, rubricScore, instructorFeedback: feedback }
          : s
      ),
    }));
  };

  const saveCourse = (course: Course) => {
    setState((prev) => {
      const exists = prev.courses.some((c) => c.id === course.id);
      return {
        ...prev,
        courses: exists
          ? prev.courses.map((c) => (c.id === course.id ? course : c))
          : [course, ...prev.courses],
      };
    });
  };

  const addLessonToModule = (courseId: string, moduleId: string, lesson: Lesson) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id !== courseId
          ? c
          : {
              ...c,
              modules: c.modules.map((m) =>
                m.id !== moduleId ? m : { ...m, lessons: [...m.lessons, lesson] }
              ),
            }
      ),
    }));
  };

  const toggleCoursePublish = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === courseId ? { ...c, published: !c.published } : c)),
    }));
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
    }));
  };

  const updateBranding = (patch: Partial<PlatformBranding>) => {
    setState((prev) => ({ ...prev, branding: { ...prev.branding, ...patch } }));
  };

  const markNotificationRead = (notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n
      ),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      users: SEED_USERS,
      currentUserId: null,
      courses: FLAGSHIP_COURSES,
      enrolments: SEED_ENROLMENTS,
      submissions: [],
      attempts: [],
      payments: SEED_PAYMENTS,
      certificates: SEED_CERTIFICATES,
      notifications: SEED_NOTIFICATIONS,
      branding: DEFAULT_BRANDING,
    });
  };

  return (
    <AcademyContext.Provider
      value={{
        isOnline,
        isDemoMode: !isFirebaseConfigured,
        currentUser,
        users: state.users,
        courses: state.courses,
        enrolments: state.enrolments,
        submissions: state.submissions,
        attempts: state.attempts,
        payments: state.payments,
        certificates: state.certificates,
        notifications: state.notifications,
        branding: state.branding,
        login,
        loginAsDemoRole,
        register,
        logout,
        updateProfile,
        getEnrolment,
        setLastLesson,
        submitActivity,
        completeLesson,
        toggleOfflineLesson,
        recordAssessmentAttempt,
        initiateCoursePayment,
        issueComplimentaryEnrolment,
        findCertificateByCode,
        revokeCertificate,
        reissueCertificate,
        reviewSubmission,
        saveCourse,
        addLessonToModule,
        toggleCoursePublish,
        updateUserRole,
        updateBranding,
        markNotificationRead,
        resetDemoData,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used inside AcademyProvider');
  return ctx;
}
