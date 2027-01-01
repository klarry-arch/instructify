import {
  Course,
  PathwayId,
  PlatformBranding,
  UserProfile,
  CertificateRecord,
  PaymentTransaction,
  Enrolment,
  AppNotification,
} from '../types/academy';

export const LEARNING_PATHWAYS: {
  id: PathwayId;
  code: string;
  title: string;
  objective: string;
  accent: string;
  courseSummaries: string[];
}[] = [
  {
    id: 'digital-literacy',
    code: 'PATHWAY 1',
    title: 'Digital Literacy for Teachers',
    objective:
      'Equip Kenyan teachers with essential digital competencies for classroom productivity, cloud collaboration, and learner data safety.',
    accent: 'royal',
    courseSummaries: [
      'Computer & Digital Fundamentals',
      'Microsoft 365 for Educators',
      'Digital Communication & Collaboration',
      'Cybersecurity & Digital Responsibility',
    ],
  },
  {
    id: 'ict-integration',
    code: 'PATHWAY 2',
    title: 'ICT Integration in Teaching & Learning',
    objective:
      'Enable teachers to integrate digital tools, interactive quizzes, and blended learning into Kenya’s Competency-Based Education (CBE).',
    accent: 'teal',
    courseSummaries: [
      'Introduction to ICT Integration',
      'Digital Teaching Resources',
      'Digital Assessment (Forms & Rubrics)',
      'Blended Learning & Kenya CBE Alignment',
    ],
  },
  {
    id: 'ai-educators',
    code: 'PATHWAY 3',
    title: 'Artificial Intelligence for Educators',
    objective:
      'Help teachers responsibly apply generative AI to design CBC lesson plans, rubrics, differentiated activities, and formative feedback.',
    accent: 'gold',
    courseSummaries: [
      'Introduction to Artificial Intelligence',
      'AI Prompt Engineering for Teachers',
      'AI for CBC Lesson Planning & Assessment',
      'AI Ethics, Accuracy & Learner Privacy',
    ],
  },
];

export const DEFAULT_BRANDING: PlatformBranding = {
  academyName: 'Instructify CPD Academy',
  tagline: 'Empowering Teachers Through Digital Skills',
  primaryNavy: '#0D306F',
  royalBlue: '#1652B8',
  tealGreen: '#16875B',
  goldAccent: '#FFC928',
  authorizedSignatoryName: 'Alex Kipchirchir',
  authorizedSignatoryTitle: 'Director of Academic Innovation, Instructify Kenya',
  certificateDisclaimer:
    'Issued by Instructify CPD Academy as a Certificate of Completion for self-paced professional development. Verify authenticity online via QR code.',
};

export const KENYAN_COUNTIES = [
  'Nairobi',
  'Mombasa',
  'Kisumu',
  'Nakuru',
  'Kiambu',
  'Uasin Gishu',
  'Machakos',
  'Kajiado',
  'Nyeri',
  'Meru',
  'Kakamega',
  'Kilifi',
  'Bungoma',
  'Kericho',
  'Kisii',
  'Embu',
  'Laikipia',
  'Trans Nzoia',
  'Nandi',
  'Other County',
];

export const FLAGSHIP_COURSES: Course[] = [
  {
    id: 'crs-digital-literacy',
    slug: 'digital-literacy-essentials-for-teachers',
    pathwayId: 'digital-literacy',
    pathwayTitle: 'Digital Literacy for Teachers',
    title: 'Digital Literacy Essentials for Teachers',
    subtitle: 'Master Windows, Microsoft 365, cloud collaboration, and learner data safety.',
    description:
      'Build rock-solid everyday digital confidence for lesson preparation, school record-keeping, Microsoft 365 productivity, and safe digital citizenship aligned with Kenya’s Data Protection Act, 2019.',
    level: 'Beginner',
    durationHours: 10,
    priceKes: 1500,
    isFlagship: true,
    published: true,
    thumbnail: '/images/course-digital.jpg',
    instructorName: 'Grace Wanjiku, M.Ed.',
    instructorTitle: 'Lead Digital Literacy Facilitator',
    outcomes: [
      'Organize schemes of work, lesson notes, and learner records cleanly in Windows and OneDrive.',
      'Create professional schemes of work in Word, class trackers in Excel, and visual decks in PowerPoint.',
      'Protect school accounts and learner records using strong passwords and phishing awareness.',
    ],
    modules: [
      {
        id: 'mod-dl-1',
        courseId: 'crs-digital-literacy',
        title: 'Module 1: Digital Fundamentals & Smart File Organisation',
        description: 'Set up an organized, low-stress digital teaching workspace on Windows and Android.',
        sequence: 1,
        lessons: [
          {
            id: 'les-dl-1-1',
            moduleId: 'mod-dl-1',
            title: 'Organising Your Digital Teaching Workspace & OneDrive Backup',
            durationMinutes: 25,
            learningOutcomes: [
              'Create a term-by-term CBC folder structure on your computer or phone.',
              'Sync teaching documents to OneDrive so lesson plans are never lost.',
              'Apply clear file-naming conventions for schemes of work and assessments.',
            ],
            requiredTools: ['Windows Laptop or Android Phone', 'Microsoft Account / OneDrive (Free)'],
            prerequisites: 'None — designed for teachers at any starting level.',
            learnSections: [
              {
                heading: 'Why File Structure Saves 3+ Hours Every Week',
                body: 'Most teachers lose time hunting for "Scheme_Final_FINAL2.docx" on a cluttered desktop. A simple four-folder hierarchy (Academic Year → Term → Grade & Learning Area → Lesson Notes / Assessments) keeps every KICD curriculum design, rubric, and handout two clicks away.',
                keyTakeaway:
                  'Use the pattern: Grade7_Math_Term1_Measurement_LessonPlan.docx so files sort chronologically and stay searchable.',
                expandableNote: {
                  title: 'Low-Bandwidth Tip for Kenyan Schools',
                  content:
                    'Enable "Files On-Demand" in OneDrive or mark only your current term folder as "Always keep on this device". You can edit lessons offline during power or internet outages and sync automatically once Wi-Fi or mobile data returns.',
                },
              },
              {
                heading: 'Protecting Learner Data While Collaborating',
                body: 'Under Kenya’s Data Protection Act (2019), learner admission numbers, assessment scores, and contact details are personal data. Always store mark sheets in private folders rather than public WhatsApp groups, and use "Specific People" sharing links instead of "Anyone with the link".',
              },
            ],
            demoTitle: 'Creating a Term-Ready CBC Folder Tree & Cloud Backup',
            demoVideoCaption: 'Guided 5-step demonstration — works identically on Windows 11 and OneDrive mobile.',
            demoSteps: [
              {
                stepNumber: 1,
                title: 'Open File Explorer (Windows) or OneDrive App (Android)',
                instruction: 'Navigate to your Documents folder or the Files tab inside OneDrive.',
              },
              {
                stepNumber: 2,
                title: 'Create the Root Academic Folder',
                instruction: 'Create a new folder named "2026_Teaching_Portfolio".',
              },
              {
                stepNumber: 3,
                title: 'Add Term and Learning Area Subfolders',
                instruction:
                  'Inside it, create "Term_1", "Term_2", and "Term_3". Inside Term_1, add subfolders for each subject (e.g., "Grade6_Science_Tech").',
              },
              {
                stepNumber: 4,
                title: 'Rename One Existing Document Using Clear Conventions',
                instruction:
                  'Right-click a scheme of work or worksheet and rename it with Grade, Subject, Strand, and Date.',
                tip: 'Avoid spaces or special characters like / or ? in filenames to prevent upload errors.',
              },
              {
                stepNumber: 5,
                title: 'Verify Cloud Sync Status',
                instruction:
                  'Check for the green checkmark icon beside your folder to confirm it is backed up and available offline.',
              },
            ],
            activity: {
              id: 'act-dl-1-1',
              title: 'Build Your Term Teaching Folder Architecture',
              instructions: [
                'Create a folder structure for one subject and grade you teach this term.',
                'Include subfolders for: Schemes of Work, Lesson Plans, Assessments, and Learner Evidence.',
                'Write out your folder path and three standardized filenames below (or attach a screenshot).',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'Clear hierarchy by Term, Grade, and Learning Area',
                'Consistent, searchable file-naming convention',
                'Evidence of private storage for learner records',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-dl-1-1a',
                type: 'mcq',
                prompt: 'Which filename follows best practice for a Grade 7 Integrated Science lesson plan?',
                options: [
                  'lesson plan new final (2).docx',
                  'Grade7_IntScience_Term1_Mixtures_LessonPlan.docx',
                  'sci??2026.docx',
                  'Document1.docx',
                ],
                correctAnswer: 'Grade7_IntScience_Term1_Mixtures_LessonPlan.docx',
                explanation:
                  'Structured filenames with Grade, Subject, Term, and Strand make documents instantly searchable across devices.',
              },
              {
                id: 'kc-dl-1-1b',
                type: 'true-false',
                prompt:
                  'Sharing a learner assessment spreadsheet with "Anyone with the link can edit" is safe as long as you only post it in a school WhatsApp group.',
                options: ['True', 'False'],
                correctAnswer: 'False',
                explanation:
                  'Public links can be forwarded outside the group. Always restrict learner records to specific authorized accounts.',
              },
            ],
            summary: {
              keyPoints: [
                'A four-level folder tree eliminates lost lesson plans.',
                'OneDrive offline sync protects your work during network or power interruptions.',
                'Private sharing permissions keep learner records compliant with Kenya’s Data Protection Act.',
              ],
              skillsAcquired: ['Structured File Management', 'Cloud Backup & Offline Sync', 'Learner Data Hygiene'],
              classroomApplication:
                'Before Monday morning, move all Term 1 schemes of work and assessment rubrics into your new folder structure and pin the folder to Quick Access.',
            },
            sequence: 1,
          },
        ],
      },
      {
        id: 'mod-dl-2',
        courseId: 'crs-digital-literacy',
        title: 'Module 2: Microsoft 365 & Cybersecurity for Educators',
        description: 'Build automated CBC mark trackers in Excel and secure school accounts against phishing.',
        sequence: 2,
        lessons: [
          {
            id: 'les-dl-2-1',
            moduleId: 'mod-dl-2',
            title: 'Tracking CBC Performance Levels in Excel & Protecting School Accounts',
            durationMinutes: 30,
            learningOutcomes: [
              'Use Excel formulas (AVERAGE, IF) to summarize formative CBC competency levels.',
              'Recognize common phishing messages targeting Kenyan teachers and school bursars.',
              'Enable two-factor authentication (2FA) on email and school portal accounts.',
            ],
            requiredTools: ['Microsoft Excel (Desktop or Free Web)', 'Smartphone for 2FA'],
            prerequisites: 'Completion of Module 1.',
            learnSections: [
              {
                heading: 'Fast Competency Tracking with Excel',
                body: 'Instead of manually tallying learner scores at the end of term, Excel calculates averages and assigns CBC performance bands (Exceeding, Meeting, Approaching, Below Expectation) automatically as you enter weekly formative observations.',
                keyTakeaway:
                  'Use =AVERAGE(C2:F2) for strand scores and conditional formatting to spotlight learners who need targeted remedial support early.',
              },
              {
                heading: 'Spotting Phishing & Credential Scams',
                body: 'Educators frequently receive urgent SMS or emails claiming "Your TSC / school email will be suspended in 2 hours — click here to verify." Always inspect the sender domain, never share OTP codes, and verify requests directly through official portals.',
              },
            ],
            demoTitle: 'Setting Up a CBC Strand Tracker in Excel',
            demoVideoCaption: 'Step-by-step build of a reusable Grade 6–9 formative rubric sheet.',
            demoSteps: [
              {
                stepNumber: 1,
                title: 'Create Column Headers',
                instruction: 'Enter Learner Code, Strand 1, Strand 2, Strand 3, Average, and Performance Band in Row 1.',
              },
              {
                stepNumber: 2,
                title: 'Insert the AVERAGE Formula',
                instruction: 'In cell E2, type =AVERAGE(B2:D2) and press Enter.',
              },
              {
                stepNumber: 3,
                title: 'Apply Conditional Formatting',
                instruction:
                  'Highlight the Average column, select Conditional Formatting → Color Scales to visually flag learners needing support.',
              },
              {
                stepNumber: 4,
                title: 'Protect Your Sheet Before Sharing',
                instruction: 'Use Review → Protect Sheet so formulas cannot be accidentally overwritten by colleagues.',
              },
            ],
            activity: {
              id: 'act-dl-2-1',
              title: 'Design a 5-Learner CBC Formative Tracker Formula',
              instructions: [
                'Draft the column layout for one learning area you teach (using learner aliases, never real student names).',
                'Write the Excel formula you would use to compute a learner’s strand average.',
                'List two cybersecurity habits you will apply to keep that tracker private.',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'Correct use of Excel formula syntax',
                'Alignment to CBC performance bands',
                'Practical data privacy / password safeguards',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-dl-2-1a',
                type: 'fill-blank',
                prompt: 'Type the Excel function name used to calculate the arithmetic mean of cells B2 through E2 (one word):',
                correctAnswer: 'AVERAGE',
                explanation: 'The =AVERAGE(B2:E2) function calculates the arithmetic mean automatically.',
              },
              {
                id: 'kc-dl-2-1b',
                type: 'mcq',
                prompt: 'You receive an SMS asking for your 6-digit email verification code to "unlock a free teacher grant". What should you do?',
                options: [
                  'Reply with the code immediately',
                  'Forward the code to your colleague to check',
                  'Ignore and report the message — never share OTP codes',
                  'Click the shortened link to read more',
                ],
                correctAnswer: 'Ignore and report the message — never share OTP codes',
                explanation: 'One-time passcodes (OTPs) are strictly private and allow attackers to hijack your account.',
              },
            ],
            summary: {
              keyPoints: [
                'Excel formulas automate formative CBC reporting and highlight learning gaps early.',
                'Never share OTP codes or click urgent unverified login links.',
                'Use aliases when sharing sample spreadsheets in training workshops.',
              ],
              skillsAcquired: ['Excel Academic Tracking', 'Phishing Detection', 'Account Security (2FA)'],
              classroomApplication:
                'Turn on Two-Factor Authentication on your primary teaching email today and convert one paper mark book into a protected Excel tracker.',
            },
            sequence: 1,
          },
        ],
      },
    ],
    finalAssessment: {
      id: 'asm-dl-final',
      courseId: 'crs-digital-literacy',
      title: 'Digital Literacy Essentials — Final Competency Assessment',
      passMark: 70,
      maxAttempts: 3,
      randomizeQuestions: true,
      durationMinutes: 15,
      questions: [
        {
          id: 'fa-dl-1',
          type: 'mcq',
          prompt: 'Which OneDrive feature lets Kenyan teachers edit lesson plans during internet outages and sync later?',
          options: ['Public Link Sharing', 'Offline Sync / Always keep on this device', 'Incognito Mode', 'Recycle Bin'],
          correctAnswer: 'Offline Sync / Always keep on this device',
          explanation: 'Marking active term folders for offline access ensures uninterrupted lesson preparation.',
        },
        {
          id: 'fa-dl-2',
          type: 'true-false',
          prompt: 'Using learner aliases instead of full names when demonstrating a sample mark sheet supports Kenya’s Data Protection Act.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation: 'Data minimisation protects learner identities during training and collaboration.',
        },
        {
          id: 'fa-dl-3',
          type: 'mcq',
          prompt: 'What is the strongest first line of defense if someone guesses your school email password?',
          options: [
            'Using the same password on every site',
            'Two-Factor Authentication (2FA)',
            'Writing the password on a sticky note',
            'Turning off software updates',
          ],
          correctAnswer: 'Two-Factor Authentication (2FA)',
          explanation: '2FA requires a second verification factor even if a password is compromised.',
        },
      ],
    },
  },
  {
    id: 'crs-ict-integration',
    slug: 'practical-ict-integration-in-teaching',
    pathwayId: 'ict-integration',
    pathwayTitle: 'ICT Integration in Teaching & Learning',
    title: 'Practical ICT Integration in Teaching',
    subtitle: 'Create interactive quizzes, digital worksheets, and learner-centred CBC lessons.',
    description:
      'Move beyond projecting static slides. Learn how to select the right digital tools for KICD learning outcomes, build auto-marked Microsoft & Google Forms quizzes, and deliver inclusive blended instruction.',
    level: 'Intermediate',
    durationHours: 15,
    priceKes: 2000,
    isFlagship: true,
    published: true,
    thumbnail: '/images/course-ict.jpg',
    instructorName: 'Dr. Samuel Ochieng',
    instructorTitle: 'ICT Pedagogy & CBC Specialist',
    outcomes: [
      'Align digital tools directly to KICD Specific Learning Outcomes (SLOs) using practical frameworks.',
      'Build auto-marked formative quizzes with instant learner feedback in Microsoft Forms.',
      'Design low-bandwidth blended activities that work in both smart classrooms and resource-constrained schools.',
    ],
    modules: [
      {
        id: 'mod-ict-1',
        courseId: 'crs-ict-integration',
        title: 'Module 1: Digital Assessment with Microsoft Forms',
        description: 'Design fast, auto-graded formative checks that give teachers actionable insight in minutes.',
        sequence: 1,
        lessons: [
          {
            id: 'les-ict-1-1',
            moduleId: 'mod-ict-1',
            title: 'Creating an Online Quiz Using Microsoft Forms',
            durationMinutes: 30,
            learningOutcomes: [
              'Create a structured formative quiz with multiple question types in Microsoft Forms.',
              'Configure automatic marking, point values, and explanatory feedback per option.',
              'Share quizzes safely via QR code or short link and interpret response analytics.',
            ],
            requiredTools: ['Microsoft Forms (Free Account)', 'Web Browser on Laptop or Android'],
            prerequisites: 'Basic browser and email navigation.',
            learnSections: [
              {
                heading: 'Formative Assessment That Serves Learning',
                body: 'In Kenya’s Competency-Based Education, assessment answers three questions: Where is the learner now? Where should they progress to? How will they get there? Digital quizzes save marking hours while revealing immediately which sub-strand most learners misunderstood.',
                keyTakeaway:
                  'Add a 1-sentence feedback note to every wrong option so learners understand WHY an answer is incorrect the moment they submit.',
              },
              {
                heading: 'Low-Bandwidth Classroom Delivery Options',
                body: 'Even if learners do not have individual tablets, you can run a Microsoft Form in stations (groups of 4 sharing one device), project the quiz for whole-class voting, or share the mobile-friendly link for weekend parent-supported revision.',
              },
            ],
            demoTitle: 'Step-by-Step: Creating an Online Quiz Using Microsoft Forms',
            demoVideoCaption: 'Complete 8-step walkthrough from blank quiz to live classroom link.',
            demoSteps: [
              { stepNumber: 1, title: 'Open Microsoft Forms', instruction: 'Visit forms.office.com in your browser.' },
              { stepNumber: 2, title: 'Sign In', instruction: 'Sign in using your personal or school Microsoft account.' },
              { stepNumber: 3, title: 'Select New Quiz', instruction: 'Click "New Quiz" (not "New Form") so auto-grading and points are enabled.' },
              { stepNumber: 4, title: 'Enter Title & Description', instruction: 'Add the Grade, Learning Area, Strand, and clear learner instructions.' },
              { stepNumber: 5, title: 'Add Multiple-Choice & Short-Answer Questions', instruction: 'Click "+ Add new" and mix Choice and Text questions aligned to your SLO.' },
              { stepNumber: 6, title: 'Identify Correct Answers & Allocate Marks', instruction: 'Click the checkmark beside each correct option, add feedback text, and assign points.' },
              { stepNumber: 7, title: 'Preview on Computer & Mobile', instruction: 'Click "Preview" and toggle between Computer and Mobile views to check readability.' },
              { stepNumber: 8, title: 'Share with Learners', instruction: 'Click "Collect responses", copy the shortened link or download the QR code for classroom display.' },
            ],
            activity: {
              id: 'act-ict-1-1',
              title: 'Create Your First Digital Quiz',
              instructions: [
                'Create a 5-question formative quiz in Microsoft Forms or Google Forms for a topic you teach.',
                'Include at least two question types (e.g., Multiple Choice and Short Answer).',
                'Allocate marks and add feedback for at least two questions.',
                'Preview the quiz and submit the shareable link (or paste your 5 questions & answers) below.',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'At least 5 curriculum-aligned questions',
                'Minimum of two distinct question types',
                'Clear mark allocation and learner feedback included',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-ict-1-1a',
                type: 'mcq',
                prompt: 'In Microsoft Forms, why should you choose "New Quiz" instead of "New Form" for a classroom check?',
                options: [
                  'New Form cannot be opened on Android phones',
                  'New Quiz enables answer keys, automatic marking, and point allocation',
                  'New Quiz requires a paid subscription',
                  'New Form only allows one question',
                ],
                correctAnswer: 'New Quiz enables answer keys, automatic marking, and point allocation',
                explanation: 'Only Quiz mode provides answer keys, automated scoring, and per-option formative feedback.',
              },
              {
                id: 'kc-ict-1-1b',
                type: 'true-false',
                prompt: 'You can preview how a Microsoft Forms quiz looks on an Android smartphone before sharing it with learners.',
                options: ['True', 'False'],
                correctAnswer: 'True',
                explanation: 'The Preview button includes both Computer and Mobile layout toggles.',
              },
            ],
            summary: {
              keyPoints: [
                'Digital quizzes shift teacher time from manual marking to targeted instructional support.',
                'Built-in feedback notes turn every quiz into an active learning moment.',
                'Mobile preview ensures readability for learners and parents on smartphones.',
              ],
              skillsAcquired: ['Digital Quiz Authoring', 'Automated Formative Feedback', 'QR/Link Classroom Distribution'],
              classroomApplication:
                'Administer your 5-question quiz at the end of your next lesson and use the Response Summary chart to pick one concept to reteach.',
            },
            sequence: 1,
          },
        ],
      },
      {
        id: 'mod-ict-2',
        courseId: 'crs-ict-integration',
        title: 'Module 2: ICT Integration in Kenya’s CBE',
        description: 'Pair digital media with differentiated, inclusive classroom tasks.',
        sequence: 2,
        lessons: [
          {
            id: 'les-ict-2-1',
            moduleId: 'mod-ict-2',
            title: 'Designing Learner-Centred Digital Activities for Mixed-Ability Classes',
            durationMinutes: 35,
            learningOutcomes: [
              'Select digital resources that match KICD strands and sub-strands rather than using tech for its own sake.',
              'Differentiate digital tasks for learners needing support, advanced learners, and learners with accessibility needs.',
            ],
            requiredTools: ['Presentation Tool (PowerPoint/Canva)', 'KICD Curriculum Design'],
            prerequisites: 'Module 1.',
            learnSections: [
              {
                heading: 'Pedagogy First, Technology Second',
                body: 'Effective ICT integration starts with the Specific Learning Outcome. Ask: "What can learners create, explore, or demonstrate with this digital tool that was harder on paper?" For example, using a 2-minute local-context video or interactive simulation before a hands-on group experiment.',
                keyTakeaway:
                  'Great ICT lessons put learners in the driver’s seat — observing, discussing, creating, and demonstrating competencies.',
              },
            ],
            demoTitle: 'Mapping a KICD Sub-Strand to a Blended Activity',
            demoVideoCaption: 'Example: Grade 6 Science & Technology — Separating Mixtures.',
            demoSteps: [
              { stepNumber: 1, title: 'Identify the KICD Specific Learning Outcome', instruction: 'Start from what the learner should be able to do by the end of the lesson.' },
              { stepNumber: 2, title: 'Choose One High-Impact Digital Element', instruction: 'Select a short offline-saved video clip or labelled visual slide showing filtration.' },
              { stepNumber: 3, title: 'Build Tiered Group Roles', instruction: 'Assign accessible roles (demonstrator, recorder, presenter, safety checker) so every learner participates.' },
              { stepNumber: 4, title: 'Capture Competency Evidence', instruction: 'Take a photo of group setups (without identifiable faces) or collect a 3-question digital exit ticket.' },
            ],
            activity: {
              id: 'act-ict-2-1',
              title: 'Draft a Blended CBE Activity Plan',
              instructions: [
                'Choose one sub-strand from your teaching subject.',
                'Describe one digital tool you will integrate and explain how it supports active learner participation.',
                'State one adaptation for learners who require additional support.',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'Clear link to a Specific Learning Outcome',
                'Active learner role (not passive screen watching)',
                'Concrete inclusive adaptation included',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-ict-2-1a',
                type: 'mcq',
                prompt: 'What should guide the choice of a digital tool in a CBC lesson?',
                options: [
                  'Whichever app has the most animations',
                  'The Specific Learning Outcome and learner needs',
                  'Using as many apps as possible in 40 minutes',
                  'Replacing all practical classroom activities with videos',
                ],
                correctAnswer: 'The Specific Learning Outcome and learner needs',
                explanation: 'Pedagogy and learning outcomes must always drive technology choices.',
              },
            ],
            summary: {
              keyPoints: [
                'Always start with the KICD learning outcome, then pick one purposeful digital tool.',
                'Differentiated roles ensure inclusive participation across diverse abilities.',
              ],
              skillsAcquired: ['CBE-Aligned ICT Planning', 'Inclusive Digital Differentiation'],
              classroomApplication:
                'Deliver one blended lesson this week where learners actively discuss or demonstrate what they saw on screen.',
            },
            sequence: 1,
          },
        ],
      },
    ],
    finalAssessment: {
      id: 'asm-ict-final',
      courseId: 'crs-ict-integration',
      title: 'Practical ICT Integration — Final Competency Assessment',
      passMark: 70,
      maxAttempts: 3,
      randomizeQuestions: true,
      durationMinutes: 15,
      questions: [
        {
          id: 'fa-ict-1',
          type: 'mcq',
          prompt: 'Which approach best reflects Competency-Based Assessment using digital tools?',
          options: [
            'Giving a single exam at the end of the year only',
            'Using quick digital checks and practical tasks to identify gaps and adjust teaching',
            'Grading learners without sharing feedback',
            'Using technology without aligning to learning outcomes',
          ],
          correctAnswer: 'Using quick digital checks and practical tasks to identify gaps and adjust teaching',
          explanation: 'Formative digital assessment informs instruction and supports learner growth.',
        },
        {
          id: 'fa-ict-2',
          type: 'true-false',
          prompt: 'Blended learning can work effectively in Kenyan schools with limited devices through group stations and offline-cached media.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation: 'Station rotation and teacher-guided projection make ICT integration feasible even with few devices.',
        },
        {
          id: 'fa-ict-3',
          type: 'mcq',
          prompt: 'Before sharing a Microsoft Forms quiz link with learners, what is the best quality check?',
          options: [
            'Skip previewing to save time',
            'Use Preview in both Computer and Mobile views and verify answer keys',
            'Remove all point values',
            'Turn off feedback notes',
          ],
          correctAnswer: 'Use Preview in both Computer and Mobile views and verify answer keys',
          explanation: 'Checking both layouts ensures smooth participation on smartphones and desktops.',
        },
      ],
    },
  },
  {
    id: 'crs-ai-educators',
    slug: 'artificial-intelligence-for-educators',
    pathwayId: 'ai-educators',
    pathwayTitle: 'Artificial Intelligence for Educators',
    title: 'Artificial Intelligence for Educators',
    subtitle: 'Prompt engineering, AI-assisted CBC lesson planning, rubrics, and ethical AI use.',
    description:
      'Harness generative AI responsibly as your teaching co-pilot. Master structured prompting to draft KICD-aligned lesson plans, differentiated worksheets, and assessment rubrics while safeguarding accuracy and learner privacy.',
    level: 'Intermediate',
    durationHours: 15,
    priceKes: 2500,
    isFlagship: true,
    published: true,
    thumbnail: '/images/course-ai.jpg',
    instructorName: 'Alex Kipchirchir',
    instructorTitle: 'EdTech & AI Pedagogy Director',
    outcomes: [
      'Write high-precision teacher prompts using the R-C-T-F (Role, Context, Task, Format) framework.',
      'Generate and critically verify CBC lesson plans, differentiated tasks, and scoring rubrics in minutes.',
      'Apply ethical AI guardrails to prevent hallucinations, bias, and learner data exposure.',
    ],
    modules: [
      {
        id: 'mod-ai-1',
        courseId: 'crs-ai-educators',
        title: 'Module 1: AI Prompt Engineering & CBC Lesson Planning',
        description: 'Turn vague AI outputs into Kenyan classroom-ready lesson plans and activities.',
        sequence: 1,
        lessons: [
          {
            id: 'les-ai-1-1',
            moduleId: 'mod-ai-1',
            title: 'The R-C-T-F Prompt Framework for Kenyan CBC Lesson Plans',
            durationMinutes: 30,
            learningOutcomes: [
              'Structure teacher prompts with Role, Context (Kenyan CBC Grade/Strand), Task, and Output Format.',
              'Refine AI drafts by requesting locally available materials and differentiated learner tasks.',
              'Verify every AI-generated fact and curriculum alignment before entering the classroom.',
            ],
            requiredTools: ['Any Generative AI Assistant (Gemini, Copilot, or ChatGPT)', 'KICD Curriculum Design'],
            prerequisites: 'Basic web browsing skills.',
            learnSections: [
              {
                heading: 'Why Generic Prompts Produce Generic Lessons',
                body: 'Typing "Write a Grade 5 math lesson" gives you a foreign textbook outline with dollars and snowmen. Adding Kenyan context, the exact KICD sub-strand, class size, locally available resources, and 40-minute pacing transforms AI into an accurate planning assistant.',
                keyTakeaway:
                  'R-C-T-F Formula: Role ("Act as a Kenyan Grade 5 Mathematics teacher") + Context (CBC Strand, 40 mins, local market items) + Task (lesson plan + 3 differentiated tasks) + Format (clean table with timings).',
                expandableNote: {
                  title: 'Teacher-in-the-Loop Rule',
                  content:
                    'AI accelerates drafting, but the teacher remains the professional authority. Always verify curriculum accuracy, cultural appropriateness, and mathematical correctness before printing or teaching.',
                },
              },
            ],
            demoTitle: 'Prompting a Complete 40-Minute CBC Lesson Plan',
            demoVideoCaption: 'Live refinement from a weak prompt to a classroom-ready Kenyan CBC lesson.',
            demoSteps: [
              { stepNumber: 1, title: 'Define the Role', instruction: 'Start with: "Act as an experienced Kenyan CBC Grade 7 Mathematics teacher."' },
              { stepNumber: 2, title: 'Provide Kenyan Curriculum Context', instruction: 'Specify Strand (Measurement), Sub-strand (Length), class size (45 learners), and locally available tools (rulers, strings, classroom desks).' },
              { stepNumber: 3, title: 'State the Exact Task', instruction: 'Ask for a 40-minute lesson with Introduction (5m), Guided Practice (15m), Group Activity (15m), and Exit Check (5m), plus 3 differentiated tiers.' },
              { stepNumber: 4, title: 'Specify the Output Format', instruction: 'Request a structured table with columns: Stage, Time, Teacher Activity, Learner Activity, and Core Competency.' },
              { stepNumber: 5, title: 'Review & Human-Verify', instruction: 'Check every calculation, local currency example (KES), and KICD learning outcome.' },
            ],
            activity: {
              id: 'act-ai-1-1',
              title: 'Craft & Refine Your Own R-C-T-F CBC Prompt',
              instructions: [
                'Write a complete R-C-T-F prompt for one lesson you will teach next week.',
                'Include Kenyan classroom context, lesson duration, locally available materials, and one differentiation request.',
                'Paste your prompt (and optionally a short reflection on how you verified the AI output) below.',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'Includes all four R-C-T-F elements clearly',
                'Grounded in Kenyan CBC context and local resources',
                'Includes differentiation or formative assessment request',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-ai-1-1a',
                type: 'mcq',
                prompt: 'In the R-C-T-F prompt framework, what does the "C" stand for?',
                options: ['Complexity', 'Context (Grade, Kenyan CBC strand, resources, time)', 'Copying', 'Certification'],
                correctAnswer: 'Context (Grade, Kenyan CBC strand, resources, time)',
                explanation: 'Providing rich Kenyan CBC context prevents generic or foreign-aligned AI outputs.',
              },
              {
                id: 'kc-ai-1-1b',
                type: 'true-false',
                prompt: 'You can safely paste a spreadsheet containing learners’ full names, admission numbers, and medical notes into a public AI chatbot to generate report comments.',
                options: ['True', 'False'],
                correctAnswer: 'False',
                explanation: 'Never paste personally identifiable learner data into public AI tools. Use anonymized codes or general performance descriptors.',
              },
            ],
            summary: {
              keyPoints: [
                'Structured R-C-T-F prompts produce classroom-ready CBC drafts in seconds.',
                'Always keep the teacher in the loop to verify accuracy and cultural relevance.',
                'Never enter identifiable learner personal data into public AI tools.',
              ],
              skillsAcquired: ['R-C-T-F Prompt Engineering', 'AI-Assisted CBC Lesson Design', 'AI Privacy Guardrails'],
              classroomApplication:
                'Use your R-C-T-F prompt this week to generate a differentiated rubric for one upcoming practical lesson, then edit it to fit your learners.',
            },
            sequence: 1,
          },
        ],
      },
      {
        id: 'mod-ai-2',
        courseId: 'crs-ai-educators',
        title: 'Module 2: AI for Assessment, Rubrics & Ethical Practice',
        description: 'Build competency rubrics with AI while guarding against hallucinations and bias.',
        sequence: 2,
        lessons: [
          {
            id: 'les-ai-2-1',
            moduleId: 'mod-ai-2',
            title: 'Generating CBC Assessment Rubrics & Checking AI Ethics',
            durationMinutes: 30,
            learningOutcomes: [
              'Prompt AI to create 4-level CBC assessment rubrics (Exceeding, Meeting, Approaching, Below Expectation).',
              'Identify AI hallucinations, cultural bias, and academic integrity risks.',
            ],
            requiredTools: ['Generative AI Tool', 'Word or Google Docs'],
            prerequisites: 'Module 1.',
            learnSections: [
              {
                heading: 'Four-Level CBC Rubrics in Two Minutes',
                body: 'Writing clear observable descriptors for Exceeding, Meeting, Approaching, and Below Expectation takes time. AI can draft a structured 4-level rubric matrix from your Specific Learning Outcome, which you then fine-tune for your learners.',
                keyTakeaway:
                  'Ask AI for observable action verbs ("accurately measures and explains...") rather than vague words like "good" or "poor".',
              },
              {
                heading: 'Ethical AI Checklist for Kenyan Schools',
                body: 'Before using any AI-generated content: (1) Verify facts and math (AI can hallucinate citations or formulas), (2) Check for cultural bias, (3) Strip all student names and IDs before prompting, and (4) Teach learners to use AI for brainstorming rather than copying.',
              },
            ],
            demoTitle: 'Building & Auditing a 4-Level CBC Rubric',
            demoVideoCaption: 'How to prompt, inspect, and polish an authentic assessment rubric.',
            demoSteps: [
              { stepNumber: 1, title: 'Paste Your Specific Learning Outcome', instruction: 'Give the AI the exact KICD outcome and practical task learners will perform.' },
              { stepNumber: 2, title: 'Request the 4 Kenyan CBC Performance Levels', instruction: 'Specify Exceeding Expectation, Meeting Expectation, Approaching Expectation, and Below Expectation.' },
              { stepNumber: 3, title: 'Audit Descriptors for Measurability', instruction: 'Replace vague adjectives with clear, observable learner behaviours.' },
              { stepNumber: 4, title: 'Share Criteria with Learners Upfront', instruction: 'Discuss the rubric before the activity so learners know what excellence looks like.' },
            ],
            activity: {
              id: 'act-ai-2-1',
              title: 'Draft a 4-Level CBC Rubric & Ethics Check',
              instructions: [
                'Choose one practical classroom task in your subject.',
                'Write one observable criterion across all four CBC levels (Exceeding, Meeting, Approaching, Below Expectation).',
                'List two checks you performed to ensure the rubric is fair, accurate, and free of learner personal data.',
              ],
              submissionType: 'any',
              rubricCriteria: [
                'All 4 Kenyan CBC performance levels defined',
                'Observable, measurable language used',
                'Clear ethical / accuracy verification stated',
              ],
              required: true,
            },
            knowledgeCheck: [
              {
                id: 'kc-ai-2-1a',
                type: 'mcq',
                prompt: 'What is an "AI hallucination"?',
                options: [
                  'When a laptop screen dims to save battery',
                  'When an AI confidently generates false facts, fake citations, or incorrect calculations',
                  'When a teacher uses AI to create a rubric',
                  'When internet speed drops',
                ],
                correctAnswer: 'When an AI confidently generates false facts, fake citations, or incorrect calculations',
                explanation: 'Generative AI predicts plausible text and can invent inaccurate details, making teacher verification essential.',
              },
            ],
            summary: {
              keyPoints: [
                'AI helps draft observable 4-level CBC rubrics rapidly.',
                'Teacher review catches hallucinations and ensures fairness and privacy.',
              ],
              skillsAcquired: ['AI Rubric Design', 'Hallucination & Bias Auditing', 'Responsible AI Leadership'],
              classroomApplication:
                'Share one AI-assisted, teacher-verified 4-level rubric with your class before their next project.',
            },
            sequence: 1,
          },
        ],
      },
    ],
    finalAssessment: {
      id: 'asm-ai-final',
      courseId: 'crs-ai-educators',
      title: 'Artificial Intelligence for Educators — Final Competency Assessment',
      passMark: 70,
      maxAttempts: 3,
      randomizeQuestions: true,
      durationMinutes: 15,
      questions: [
        {
          id: 'fa-ai-1',
          type: 'mcq',
          prompt: 'Which practice is mandatory before entering classroom data into a public AI tool?',
          options: [
            'Include full student names for accuracy',
            'Remove all personally identifiable learner information',
            'Upload scanned birth certificates',
            'Share the school admin password',
          ],
          correctAnswer: 'Remove all personally identifiable learner information',
          explanation: 'Protecting learner privacy aligns with Kenya’s Data Protection Act, 2019 and safe AI ethics.',
        },
        {
          id: 'fa-ai-2',
          type: 'mcq',
          prompt: 'Why is the "Teacher-in-the-Loop" principle critical when using AI for lesson planning?',
          options: [
            'AI cannot generate text quickly',
            'Teachers must verify accuracy, curriculum alignment, and learner suitability',
            'AI replaces the teacher in the classroom',
            'It makes lessons longer',
          ],
          correctAnswer: 'Teachers must verify accuracy, curriculum alignment, and learner suitability',
          explanation: 'AI is an assistant; professional pedagogical judgement belongs to the teacher.',
        },
        {
          id: 'fa-ai-3',
          type: 'true-false',
          prompt: 'Specifying Kenyan CBC performance levels (Exceeding, Meeting, Approaching, Below Expectation) in your prompt yields more relevant rubrics.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation: 'Explicit curriculum context produces locally usable rubrics immediately.',
        },
      ],
    },
  },
];

export const SEED_USERS: UserProfile[] = [
  {
    id: 'usr-teacher-1',
    fullName: 'Grace Njeri Kamau',
    email: 'teacher@instructify.co.ke',
    phone: '+254712345678',
    role: 'learner',
    school: 'Kilimani Junior School',
    county: 'Nairobi',
    teachingLevel: 'Junior School (Grade 7–9)',
    emailVerified: true,
    registeredAt: '2026-01-14T08:30:00Z',
    notificationPrefs: { enrolment: true, reminders: true, certificates: true, emailDigest: true },
  },
  {
    id: 'usr-instructor-1',
    fullName: 'Dr. Samuel Ochieng',
    email: 'instructor@instructify.co.ke',
    phone: '+254722110099',
    role: 'instructor',
    school: 'Instructify Kenya Faculty',
    county: 'Kisumu',
    teachingLevel: 'Teacher Educator / Facilitator',
    emailVerified: true,
    registeredAt: '2026-01-05T09:00:00Z',
    notificationPrefs: { enrolment: true, reminders: true, certificates: true, emailDigest: false },
  },
  {
    id: 'usr-admin-1',
    fullName: 'Alex Kipchirchir',
    email: 'admin@instructify.co.ke',
    phone: '+254791000111',
    role: 'admin',
    school: 'Instructify Kenya HQ',
    county: 'Nairobi',
    teachingLevel: 'Academy Administrator',
    emailVerified: true,
    registeredAt: '2026-01-01T08:00:00Z',
    notificationPrefs: { enrolment: true, reminders: true, certificates: true, emailDigest: true },
  },
];

export const SEED_ENROLMENTS: Enrolment[] = [
  {
    id: 'enr-seed-1',
    userId: 'usr-teacher-1',
    courseId: 'crs-digital-literacy',
    enrolledAt: '2026-01-15T10:15:00Z',
    paymentStatus: 'verified',
    paymentTransactionId: 'pay-seed-1',
    completedLessonIds: ['les-dl-1-1'],
    lastLessonId: 'les-dl-2-1',
    progressPercent: 50,
    completionStatus: 'in-progress',
    offlineCachedLessonIds: ['les-dl-1-1'],
  },
];

export const SEED_PAYMENTS: PaymentTransaction[] = [
  {
    id: 'pay-seed-1',
    receiptNumber: 'INS-2026-01048',
    userId: 'usr-teacher-1',
    userName: 'Grace Njeri Kamau',
    userEmail: 'teacher@instructify.co.ke',
    courseId: 'crs-digital-literacy',
    courseTitle: 'Digital Literacy Essentials for Teachers',
    amountKes: 1500,
    method: 'mpesa-stk',
    phoneOrMaskedCard: '+254712***678',
    status: 'verified',
    mpesaCheckoutRequestId: 'ws_CO_150120261015001234',
    mode: 'demo-sandbox',
    createdAt: '2026-01-15T10:14:40Z',
  },
];

export const SEED_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-seed-sample',
    certificateNumber: 'ICPD-2026-00412',
    verificationCode: 'ICPD-VER-8F4K2A',
    userId: 'usr-teacher-1',
    holderName: 'Grace Njeri Kamau',
    courseId: 'crs-ict-integration',
    courseTitle: 'Practical ICT Integration in Teaching',
    learningHours: 15,
    completionDate: '2026-02-10',
    status: 'valid',
    issuedAt: '2026-02-10T14:22:00Z',
    auditTrail: [
      {
        action: 'ISSUED',
        actor: 'System Auto-Certification Engine',
        timestamp: '2026-02-10T14:22:00Z',
        note: 'All required lessons, practical activities, and final competency assessment passed.',
      },
    ],
  },
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'not-1',
    userId: 'usr-teacher-1',
    title: 'Welcome to Instructify CPD Academy',
    message: 'Resume Digital Literacy Essentials for Teachers where you left off in Module 2.',
    type: 'reminder',
    read: false,
    createdAt: '2026-02-12T07:30:00Z',
  },
  {
    id: 'not-2',
    userId: 'usr-teacher-1',
    title: 'M-Pesa Payment Confirmed',
    message: 'Receipt INS-2026-01048 (KES 1,500) verified for Digital Literacy Essentials for Teachers.',
    type: 'payment',
    read: true,
    createdAt: '2026-01-15T10:15:00Z',
  },
];
