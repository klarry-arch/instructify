export type UserRole = 'learner' | 'instructor' | 'admin';

export type PathwayId = 'digital-literacy' | 'ict-integration' | 'ai-educators';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  school?: string;
  county?: string;
  teachingLevel?: string;
  emailVerified: boolean;
  registeredAt: string;
  notificationPrefs: {
    enrolment: boolean;
    reminders: boolean;
    certificates: boolean;
    emailDigest: boolean;
  };
}

export interface DemoStep {
  stepNumber: number;
  title: string;
  instruction: string;
  tip?: string;
}

export interface KnowledgeQuestion {
  id: string;
  type: 'mcq' | 'true-false' | 'fill-blank' | 'matching' | 'short-answer';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  matchingPairs?: { left: string; right: string }[];
  explanation: string;
}

export interface PracticalActivity {
  id: string;
  title: string;
  instructions: string[];
  submissionType: 'text' | 'link' | 'file' | 'any';
  rubricCriteria: string[];
  required: boolean;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  learningOutcomes: string[];
  requiredTools: string[];
  prerequisites: string;
  /** Stage 1: LEARN */
  learnSections: {
    heading: string;
    body: string;
    keyTakeaway?: string;
    expandableNote?: { title: string; content: string };
  }[];
  /** Stage 2: WATCH / Step-by-Step Demonstration */
  demoTitle: string;
  demoVideoCaption: string;
  demoSteps: DemoStep[];
  /** Stage 3: PRACTISE / Try It Yourself */
  activity: PracticalActivity;
  /** Stage 4: ASSESS / Knowledge Check */
  knowledgeCheck: KnowledgeQuestion[];
  /** Stage 5: APPLY / Summary & Classroom Application */
  summary: {
    keyPoints: string[];
    skillsAcquired: string[];
    classroomApplication: string;
  };
  sequence: number;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  sequence: number;
  lessons: Lesson[];
}

export interface AssessmentConfig {
  id: string;
  courseId: string;
  title: string;
  passMark: number; // default 70
  maxAttempts: number; // default 3
  randomizeQuestions: boolean;
  durationMinutes?: number;
  questions: KnowledgeQuestion[];
}

export interface Course {
  id: string;
  slug: string;
  pathwayId: PathwayId;
  pathwayTitle: string;
  title: string;
  subtitle: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationHours: number;
  priceKes: number;
  isFlagship: boolean;
  published: boolean;
  thumbnail: string;
  instructorName: string;
  instructorTitle: string;
  outcomes: string[];
  modules: CourseModule[];
  finalAssessment: AssessmentConfig;
}

export interface ActivitySubmission {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  lessonId: string;
  activityId: string;
  textResponse: string;
  linkUrl?: string;
  fileName?: string;
  submittedAt: string;
  status: 'submitted' | 'approved' | 'needs-revision';
  rubricScore?: number;
  instructorFeedback?: string;
}

export interface AssessmentAttempt {
  id: string;
  userId: string;
  courseId: string;
  assessmentId: string;
  scorePercent: number;
  passed: boolean;
  attemptNumber: number;
  completedAt: string;
}

export interface Enrolment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  paymentStatus: 'verified' | 'complimentary' | 'pending';
  paymentTransactionId?: string;
  completedLessonIds: string[];
  lastLessonId?: string;
  progressPercent: number;
  completionStatus: 'in-progress' | 'completed';
  completedAt?: string;
  offlineCachedLessonIds: string[];
}

export interface PaymentTransaction {
  id: string;
  receiptNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  courseId: string;
  courseTitle: string;
  amountKes: number;
  method: 'mpesa-stk' | 'card' | 'complimentary';
  phoneOrMaskedCard: string;
  status: 'verified' | 'pending' | 'failed' | 'refunded';
  mpesaCheckoutRequestId?: string;
  mode: 'live-server-verified' | 'demo-sandbox';
  createdAt: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  verificationCode: string;
  userId: string;
  holderName: string;
  courseId: string;
  courseTitle: string;
  learningHours: number;
  completionDate: string;
  status: 'valid' | 'revoked';
  revokedReason?: string;
  issuedAt: string;
  auditTrail: { action: string; actor: string; timestamp: string; note?: string }[];
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'enrolment' | 'payment' | 'assessment' | 'certificate' | 'reminder';
  read: boolean;
  createdAt: string;
}

export interface PlatformBranding {
  academyName: string;
  tagline: string;
  primaryNavy: string;
  royalBlue: string;
  tealGreen: string;
  goldAccent: string;
  authorizedSignatoryName: string;
  authorizedSignatoryTitle: string;
  certificateDisclaimer: string;
}
