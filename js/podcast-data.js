/**
 * INSTRUCTIFY KENYA — PODCAST & INSIGHTS DATA ENGINE v2.0
 * Theme: CONVERSATIONS FOR A SMARTER FUTURE
 * Mantra: Learn · Connect · Innovate · Transform
 * 
 * Comprehensive dataset covering 10 initial episodes, featured episode,
 * guest profiles, practical classroom action frameworks, transcripts, and filtering.
 */

const PODCAST_INFO = {
  name: "The Instructify Kenya Podcast",
  mainTitle: "Digital Literacy, Safe Internet & Smarter Learning",
  mantra: "Learn · Protect · Connect · Empower",
  heroSubtitle: "Practical conversations on digital literacy skills, safe internet use, data privacy, digital citizenship, and ethical technology for educators, learners, and families across Kenya.",
  description: "Instructify Kenya's educator and learner audio series dedicated to digital literacy skills, safe internet use, data privacy and ODPC compliance, digital citizenship, media literacy, and classroom innovation.",
  host: {
    name: "Alex Nderitu",
    title: "Lead Educator & EdTech Strategist",
    organization: "Instructify Kenya",
    bio: "Passionate about transforming education across East Africa through practical digital literacy, child online protection, data privacy awareness, and future-fit competency frameworks. Alex hosts privacy experts, child-safety advocates, master teachers, and EdTech leaders to turn big digital questions into daily school and home habits.",
    image: "assets/images/founder_alex.jpg",
    linkedin: "https://www.linkedin.com/company/instructifykenya",
    twitter: "https://x.com/instructifykenya",
    email: "podcast@instructify.co.ke"
  },
  streamingLinks: [
    { name: "Spotify", icon: "spotify", url: "https://open.spotify.com", badge: "Listen on Spotify" },
    { name: "Apple Podcasts", icon: "apple", url: "https://podcasts.apple.com", badge: "Apple Podcasts" },
    { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@instructifykenya", badge: "Watch on YouTube" },
    { name: "Google Podcasts", icon: "google", url: "https://podcasts.google.com", badge: "Google Podcasts" },
    { name: "Amazon Music", icon: "amazon", url: "https://music.amazon.com", badge: "Amazon Music" }
  ],
  categories: [
    "All",
    "Digital Literacy",
    "Safe Internet",
    "Data Privacy",
    "Digital Citizenship",
    "Media Literacy",
    "AI",
    "Pedagogy",
    "Curriculum",
    "Leadership",
    "ICT"
  ]
};

const PODCAST_EPISODES = [
  {
    id: "ep-dl-01",
    slug: "digital-literacy-skills-every-educator-and-learner-needs",
    number: "S2 · Ep 01",
    episodeNum: 11,
    title: "Digital Literacy Skills Every Educator & Learner Needs Today",
    subtitle: "Moving beyond basic typing to confident cloud collaboration, critical search, and CBC digital fluency.",
    description: "Dr. Wanjiku Njoroge unpacks the practical digital literacy skills teachers, students, and parents need in 2026—from organizing cloud workspaces and verifying online sources to embedding the CBC Digital Literacy core competency in every subject.",
    category: "Digital Literacy",
    tags: ["Digital Literacy", "Digital Citizenship", "Pedagogy", "ICT", "CBC"],
    date: "October 18, 2026",
    isoDate: "2026-10-18",
    duration: "42 min",
    durationSeconds: 2520,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: true,
    themeColor: "#2563EB",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #1D4ED8 55%, #2563EB 100%)",
    guest: {
      id: "guest-wanjiku-njoroge",
      name: "Dr. Wanjiku Njoroge",
      title: "Director of Digital Literacy & CBC Innovation",
      organization: "Kenya Digital Skills Network",
      bio: "Digital education specialist who has designed school-wide digital fluency frameworks and teacher coaching toolkits across 28 Kenyan counties.",
      avatarBg: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
      accentColor: "#2563EB",
      initials: "WN",
      expertise: ["Digital Literacy", "CBC Core Competencies", "Cloud Fluency"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "True digital literacy combines technical device fluency, critical information evaluation, and safe digital creation.",
      "Schools build lasting digital confidence when everyday tasks—schemes of work, learner portfolios, and club notices—use structured cloud habits.",
      "Teaching learners how search engines rank results prevents blind copy-pasting and builds genuine research competence.",
      "Every subject teacher—not just the Computer Studies department—shares ownership of the CBC Digital Literacy competency."
    ],
    classroomActions: {
      tryIt: "Run a 15-minute 'Smart Search Challenge' where learners compare three search results on a class topic and identify which source is most credible and why.",
      adaptIt: "In low-device labs, pair three learners per computer with rotating Navigator, Researcher, and Note-Taker roles so every child builds keyboard and browser fluency.",
      transformIt: "Map a school-wide Digital Literacy Progression Ladder from Grade 1 to Grade 12 covering file hygiene, collaboration, safe browsing, and digital creation."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Welcome to our special series on Digital Literacy, Safe Internet Use, Data Privacy, and Digital Citizenship. Today Dr. Wanjiku Njoroge joins us to define the real digital literacy skills every learner and educator needs." },
      { time: "04:15", timestampSeconds: 255, speaker: "Dr. Wanjiku Njoroge", text: "Handing a child a smartphone does not make them digitally literate. Knowing how to scroll is not the same as knowing how to verify a source, protect an account, or collaborate responsibly." },
      { time: "16:40", timestampSeconds: 1000, speaker: "Dr. Wanjiku Njoroge", text: "Under CBC, Digital Literacy is a core competency across all learning areas. A Kiswahili, Science, or Social Studies teacher can reinforce critical digital habits in ten minutes a week." },
      { time: "34:20", timestampSeconds: 2060, speaker: "Alex Nderitu (Host)", text: "What is the single best first step for a teacher who still feels intimidated by new digital tools?" },
      { time: "36:05", timestampSeconds: 2165, speaker: "Dr. Wanjiku Njoroge", text: "Pick one practical workflow—like organizing lesson folders in OneDrive or Google Drive—master it with a colleague, and let your learners see you model lifelong digital learning." }
    ],
    relatedCourse: {
      title: "Digital Literacy & ICT Integration",
      category: "Digital Skills",
      link: "courses.html?category=Digital"
    }
  },
  {
    id: "ep-dl-02",
    slug: "safe-internet-use-protecting-children-and-teens-online",
    number: "S2 · Ep 02",
    episodeNum: 12,
    title: "Safe Internet Use: Protecting Learners from Online Risks",
    subtitle: "Practical guardrails against phishing, cyberbullying, unsafe links, and harmful online grooming.",
    description: "Child Online Protection specialist Samuel Ochieng shares an actionable blueprint for Kenyan schools and families to keep learners safe online—covering safe browsing habits, reporting pathways, parental controls, and open digital conversations.",
    category: "Safe Internet",
    tags: ["Safe Internet", "Digital Literacy", "Digital Citizenship", "Online Safety"],
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    duration: "45 min",
    durationSeconds: 2700,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#15803D",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #14532D 55%, #15803D 100%)",
    guest: {
      id: "guest-samuel-ochieng",
      name: "Samuel Ochieng",
      title: "Child Online Protection Specialist",
      organization: "East Africa Safer Internet Alliance",
      bio: "Leads safer-internet workshops for headteachers, guidance counselors, and parent associations across Kenya, focusing on proactive youth safeguarding.",
      avatarBg: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
      accentColor: "#15803D",
      initials: "SO",
      expertise: ["Safe Internet Use", "Child Online Protection", "Cyberbullying Response"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Fear-based internet bans drive young people into secrecy; calm, judgment-free dialogue makes learners far more likely to report suspicious contacts.",
      "Teach the 'Pause, Check, Verify' rule before clicking shortened links, pop-up giveaways, or unfamiliar WhatsApp attachments.",
      "Safe search filters, browser extensions, and DNS filtering provide a helpful safety net, but digital judgement remains the strongest shield.",
      "Every school needs a clear, student-friendly Cyberbullying & Online Safety Reporting Protocol alongside its physical safeguarding policy."
    ],
    classroomActions: {
      tryIt: "Display three real-looking sample messages (one legitimate school notice, two phishing scams) and let students spot the red flags together.",
      adaptIt: "Host a 20-minute Parent Digital Safety Clinic during termly academic clinics demonstrating YouTube Restricted Mode, Google Family Link, and safe Wi-Fi schedules.",
      transformIt: "Launch a student-led Safer Internet Ambassadors club that co-creates posters and assembly skits on spotting scams and standing up against cyberbullying."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Welcome back to The Instructify Kenya Podcast. Today Samuel Ochieng helps us answer a question every parent and teacher asks: how do we make safe internet use second nature for our learners?" },
      { time: "06:10", timestampSeconds: 370, speaker: "Samuel Ochieng", text: "We teach children how to cross a busy road in Nairobi long before they walk alone. Safe internet use deserves the exact same calm, practical rehearsal." },
      { time: "21:30", timestampSeconds: 1290, speaker: "Samuel Ochieng", text: "If a teenager feels they will immediately lose their device for reporting a creepy message, they will hide it. Safety starts with trust plus clear guardrails." }
    ],
    relatedCourse: {
      title: "Digital Literacy & Online Safety for Schools",
      category: "Digital Skills",
      link: "courses.html?category=Digital"
    }
  },
  {
    id: "ep-dl-03",
    slug: "data-privacy-and-protection-in-kenyan-schools",
    number: "S2 · Ep 03",
    episodeNum: 13,
    title: "Data Privacy & Protection: Safeguarding Learners & School Data",
    subtitle: "Navigating Kenya's Data Protection Act (2019), informed consent, password hygiene, and secure school records.",
    description: "Data privacy lawyer Adv. Faith Mutindi translates Kenya's Data Protection Act and ODPC requirements into plain English for teachers and school administrators—covering student photos, WhatsApp parent groups, LMS privacy, and strong account security.",
    category: "Data Privacy",
    tags: ["Data Privacy", "Safe Internet", "Leadership", "Digital Literacy"],
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    duration: "46 min",
    durationSeconds: 2760,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#7C3AED",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 55%, #7C3AED 100%)",
    guest: {
      id: "guest-faith-mutindi",
      name: "Adv. Faith Mutindi",
      title: "Data Privacy Counsel & EdTech Compliance Advisor",
      organization: "Nairobi Privacy & Governance Lab",
      bio: "Advises Kenyan schools, universities, and EdTech startups on Office of the Data Protection Commissioner (ODPC) registration, child data consent, and breach prevention.",
      avatarBg: "linear-gradient(135deg, #F3EEFF 0%, #DDD6FE 100%)",
      accentColor: "#7C3AED",
      initials: "FM",
      expertise: ["Kenya Data Protection Act", "Learner Privacy", "Password & Account Hygiene"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Learner admission records, health notes, exam scores, and identifiable photos are protected personal data under Kenya's Data Protection Act (2019).",
      "Schools must collect clear, informed parental consent before publishing student photos or names on social media or public newsletters.",
      "Never share full student spreadsheets, ID numbers, or medical details in unencrypted public WhatsApp groups or unlocked shared computers.",
      "Passphrases (12+ characters), unique passwords per platform, and two-factor authentication (2FA) stop over 90% of account takeovers."
    ],
    classroomActions: {
      tryIt: "Guide learners through a 'Privacy Settings Checkup' showing why location tags, phone numbers, school uniforms, and birthdates should never be public on profiles.",
      adaptIt: "Replace shared staff-room sticky-note passwords with role-based school accounts and automatic 5-minute screen locks on lab PCs.",
      transformIt: "Draft a simple one-page School Data Privacy Charter & Photo Consent Form aligned with ODPC guidelines and review it at every annual admission intake."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Every school today handles thousands of sensitive learner and parent records. Today Adv. Faith Mutindi breaks down practical Data Privacy and Protection in Kenyan schools." },
      { time: "07:45", timestampSeconds: 465, speaker: "Adv. Faith Mutindi", text: "Data privacy isn't just a legal checklist for big banks. When a school posts a child's full name, uniform badge, and home estate online without consent, that creates real-world risk." },
      { time: "25:15", timestampSeconds: 1515, speaker: "Adv. Faith Mutindi", text: "Start with data minimization: only collect what you genuinely need to teach and care for the learner, lock where it lives, and enable two-factor authentication on every admin account." }
    ],
    relatedCourse: {
      title: "School Leadership & Digital Governance",
      category: "Leadership",
      link: "courses.html?category=Leadership"
    }
  },
  {
    id: "ep-dl-04",
    slug: "raising-responsible-digital-citizens-ethics-and-empathy",
    number: "S2 · Ep 04",
    episodeNum: 14,
    title: "Raising Responsible Digital Citizens: Ethics, Empathy & Digital Footprints",
    subtitle: "Cultivating kindness, intellectual honesty, and positive online identity across classrooms and social media.",
    description: "Digital ethics educator Rev. Peter Kipchumba explores how teachers and parents can shape character online—teaching learners to manage their permanent digital footprint, credit creators fairly, and practice empathy in chats, forums, and social spaces.",
    category: "Digital Citizenship",
    tags: ["Digital Citizenship", "Digital Literacy", "Safe Internet", "Curriculum"],
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    duration: "40 min",
    durationSeconds: 2400,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#0284C7",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #0C4A6E 55%, #0284C7 100%)",
    guest: {
      id: "guest-peter-kipchumba",
      name: "Rev. Peter Kipchumba",
      title: "Digital Ethics Educator & Student Wellbeing Lead",
      organization: "Values-First Digital Schools Kenya",
      bio: "Curriculum author and school chaplain integrating Ubuntu values, empathy, and positive digital citizenship into Kenyan upper-primary and secondary character programmes.",
      avatarBg: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
      accentColor: "#0284C7",
      initials: "PK",
      expertise: ["Digital Citizenship", "Online Ethics", "Positive Digital Footprints"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Digital citizenship is character in action: the same respect, honesty, and Ubuntu we expect in person applies behind every screen.",
      "Screenshots last forever—teaching learners the 'Billboard Test' before posting prevents impulsive harm to themselves and classmates.",
      "Respecting copyright, citing sources, and crediting photographers teaches young creators to value both others' work and their own.",
      "Empower learners to build positive digital footprints through coding showcases, writing blogs, and community problem-solving projects."
    ],
    classroomActions: {
      tryIt: "Co-author a 5-point 'Class Digital Citizenship Pledge' with your students covering respectful replies, no sharing screenshots without permission, and honest citation.",
      adaptIt: "Use role-play scenario cards about group-chat disagreements so learners practice de-escalating conflict online before it escalates.",
      transformIt: "Embed Digital Citizenship mini-modules into Pastoral Programme of Instruction (PPI), Guidance & Counseling, and ICT clubs termly."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Being connected is easy; being a wise, kind, ethical digital citizen takes intentional mentorship. Today Rev. Peter Kipchumba joins us on Raising Responsible Digital Citizens." },
      { time: "08:20", timestampSeconds: 500, speaker: "Rev. Peter Kipchumba", text: "Our African principle of Ubuntu—I am because we are—is the ultimate antidote to online cruelty. Behind every username is a real human being." },
      { time: "23:10", timestampSeconds: 1390, speaker: "Rev. Peter Kipchumba", text: "Instead of only telling teens what not to post, invite them to build a portfolio of kindness, curiosity, and innovation they will be proud of ten years from now." }
    ],
    relatedCourse: {
      title: "Digital Skills & Responsible Citizenship",
      category: "Digital Skills",
      link: "courses.html?category=Digital"
    }
  },
  {
    id: "ep-dl-05",
    slug: "media-literacy-misinformation-and-ai-deepfakes",
    number: "S2 · Ep 05",
    episodeNum: 15,
    title: "Media Literacy, Misinformation & AI Deepfakes in the Classroom",
    subtitle: "Equipping learners to fact-check viral forwards, spot synthetic media, and think critically online.",
    description: "Fact-checking trainer Lydia Wambui shares simple, classroom-ready verification habits—from lateral reading and reverse image checks to identifying AI-generated voice clones and fabricated headlines before pressing forward.",
    category: "Media Literacy",
    tags: ["Media Literacy", "Digital Literacy", "AI", "Digital Citizenship"],
    date: "November 03, 2026",
    isoDate: "2026-11-03",
    duration: "39 min",
    durationSeconds: 2340,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#D97706",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #78350F 55%, #D97706 100%)",
    guest: {
      id: "guest-lydia-wambui",
      name: "Lydia Wambui",
      title: "Fact-Checking Editor & Media Literacy Trainer",
      organization: "Africa Verify Education Desk",
      bio: "Journalist and media literacy educator training teachers and youth across East Africa to combat disinformation, viral hoaxes, and synthetic AI manipulation.",
      avatarBg: "linear-gradient(135deg, #FEF9C3 0%, #FDE68A 100%)",
      accentColor: "#B45309",
      initials: "LW",
      expertise: ["Media Literacy", "Fact-Checking", "AI Deepfake Awareness"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Emotional headlines designed to trigger instant outrage or panic are the number-one hallmark of viral misinformation.",
      "Teach the SIFT method—Stop, Investigate the source, Find better coverage, Trace claims to the original—as a 60-second classroom reflex.",
      "With realistic AI images and voice clones, healthy skepticism and cross-checking official channels are core 21st-century survival skills.",
      "Media literacy strengthens both academic research quality and civic resilience across communities."
    ],
    classroomActions: {
      tryIt: "Run a 'Real or AI?' visual warm-up with 4 images and ask learners to inspect hands, text, lighting, and source metadata before voting.",
      adaptIt: "Print anonymized examples of viral 'forwarded many times' chain messages and have groups apply a 4-question verification checklist offline.",
      transformIt: "Integrate a Media & Information Literacy week into school library programmes across Languages, Social Studies, and Computer Studies."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "In a world of viral forwards and ultra-realistic AI deepfakes, how do we teach young people what to trust? Lydia Wambui joins us to unpack Media Literacy in the classroom." },
      { time: "05:30", timestampSeconds: 330, speaker: "Lydia Wambui", text: "Fact-checkers rarely stay on one webpage. They open a new tab and ask: who is behind this claim, and what do independent trusted sources say?" },
      { time: "22:45", timestampSeconds: 1365, speaker: "Lydia Wambui", text: "When students realize that pausing ten seconds before forwarding protects their whole family from hoaxes and scams, media literacy becomes deeply personal." }
    ],
    relatedCourse: {
      title: "AI for Educators & Critical Media Literacy",
      category: "AI & Digital Skills",
      link: "courses.html?category=AI"
    }
  },
  {
    id: "ep-dl-06",
    slug: "cybersecurity-hygiene-and-digital-wellbeing-for-schools",
    number: "S2 · Ep 06",
    episodeNum: 16,
    title: "Cybersecurity Hygiene & Digital Wellbeing for Kenyan Campuses",
    subtitle: "Securing school Wi-Fi, stopping mobile-money scams, and fostering healthy screen-time balance.",
    description: "School network architect Eng. Kevin Mwenda outlines practical, budget-friendly cybersecurity essentials for schools and teachers—protecting shared labs from malware, defeating social-engineering scams, and balancing productivity with digital wellbeing.",
    category: "Safe Internet",
    tags: ["Safe Internet", "Data Privacy", "Digital Literacy", "ICT"],
    date: "November 07, 2026",
    isoDate: "2026-11-07",
    duration: "43 min",
    durationSeconds: 2580,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#E11D48",
    coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #881337 55%, #E11D48 100%)",
    guest: {
      id: "guest-kevin-mwenda",
      name: "Eng. Kevin Mwenda",
      title: "School Network Security Architect",
      organization: "SecureCampus Africa",
      bio: "Cybersecurity engineer helping schools, TVETs, and training institutes secure Wi-Fi networks, prevent ransomware, and build practical cyber-hygiene cultures.",
      avatarBg: "linear-gradient(135deg, #FFE4E6 0%, #FECDD3 100%)",
      accentColor: "#E11D48",
      initials: "KM",
      expertise: ["Cyber Hygiene", "School Network Security", "Digital Wellbeing"],
      linkedin: "https://www.linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Separate guest/student Wi-Fi from administrative finance and exam networks—this single step prevents most school network breaches.",
      "Regular automatic OS updates and verified offline backups (3-2-1 backup rule) protect school records against ransomware.",
      "Beware urgent mobile-money or SIM-swap scams impersonating school bursars or ministry officials—always verify via known official phone numbers.",
      "Digital wellbeing matters too: scheduled screen-free evenings, notification boundaries, and ergonomic lab breaks sustain teacher and student health."
    ],
    classroomActions: {
      tryIt: "Audit one device today: run pending security updates, turn on 2FA for your main email, and silence non-essential notification banners during teaching hours.",
      adaptIt: "Post a clear '5 Golden Rules of Computer Lab Security' chart by the lab door covering USB scans, logging out, and never installing cracked software.",
      transformIt: "Schedule a termly IT & Cyber Hygiene Checkup combining backup recovery tests, Wi-Fi password rotation, and a 30-minute staff refresher."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Cybersecurity and digital wellbeing go hand in hand for modern schools. Eng. Kevin Mwenda shares practical cyber-hygiene habits any school can start this week." },
      { time: "09:10", timestampSeconds: 550, speaker: "Eng. Kevin Mwenda", text: "You don't need a million-shilling firewall to protect your school. Separating admin Wi-Fi from student Wi-Fi and keeping offline exam backups eliminates most catastrophic risks." },
      { time: "27:40", timestampSeconds: 1660, speaker: "Eng. Kevin Mwenda", text: "Healthy tech use also means knowing when to log off. Rested teachers and well-rested learners make sharper, safer choices online." }
    ],
    relatedCourse: {
      title: "ICT Integration & Safe Digital Classrooms",
      category: "ICT & Security",
      link: "courses.html?category=ICT"
    }
  },
  {
    id: "ep-01",
    slug: "is-the-classroom-ready-for-the-future",
    number: "Episode 01",
    episodeNum: 1,
    title: "Is the Classroom Ready for the Future?",
    subtitle: "Rethinking physical, psychological, and digital spaces for tomorrow's learners.",
    description: "In our flagship premiere, Dr. Angela Mutua explores whether our current classroom architecture, pedagogical mindset, and curriculum pacing are genuinely prepared for the accelerating future of work, automation, and global interconnectedness.",
    category: "Innovation",
    tags: ["Innovation", "Pedagogy", "Future of Work", "EdTech"],
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    duration: "44 min",
    durationSeconds: 2640,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#2563EB",
    coverGradient: "linear-gradient(135deg, #091929 0%, #17326B 50%, #2563EB 100%)",
    guest: {
      id: "guest-angela-mutua",
      name: "Dr. Angela Mutua",
      title: "Senior AI Researcher & EdTech Advisor",
      organization: "African Institute for Future Intelligence",
      bio: "Leading advisor on digital literacy frameworks to national ministries across East Africa and UNESCO consultant for ethical emerging tech integration.",
      avatarBg: "linear-gradient(135deg, #EEF2FF 0%, #DBEAFE 100%)",
      accentColor: "#2563EB",
      initials: "AM",
      expertise: ["AI Ethics", "Learning Design", "Curriculum Strategy"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Future-ready classrooms prioritize self-directed problem-solving over passive content absorption.",
      "Digital tools must reduce teacher administrative friction to allow more 1-on-1 pedagogical mentorship.",
      "Competency-based education requires authentic, real-time feedback loops rather than high-stakes term-end assessments.",
      "Infrastructure constraints can be turned into collaborative strengths through smart asynchronous learning stations."
    ],
    classroomActions: {
      tryIt: "Audit your current week's lesson plan: replace 20 minutes of teacher monologue with an inquiry-driven challenge where students formulate three testable questions.",
      adaptIt: "For low-connectivity schools, use peer discussion circles with role cards (Researcher, Synthesizer, Presenter) before consulting any digital or printed reference.",
      transformIt: "Form a departmental Future of Learning task force to draft an institutional digital learning manifesto aligned with Competency-Based Curriculum guidelines."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Welcome to Conversations for a Smarter Future by Instructify Kenya. Today we ask a fundamental question: Is the classroom ready for the future?" },
      { time: "03:15", timestampSeconds: 195, speaker: "Dr. Angela Mutua", text: "When we look at modern classrooms, we still see physical layouts and schedules designed during the industrial era. Yet the world outside demands creativity, agility, and continuous unlearning." },
      { time: "09:40", timestampSeconds: 580, speaker: "Alex Nderitu (Host)", text: "How do teachers make that shift when national exams and syllabi feel rigid?" },
      { time: "14:20", timestampSeconds: 860, speaker: "Dr. Angela Mutua", text: "It begins with agency. When learners own their inquiries, mastery follows naturally. Technology isn't about replacing the teacher; it's about amplifying authentic human connection." },
      { time: "25:30", timestampSeconds: 1530, speaker: "Dr. Angela Mutua", text: "Our research shows that schools investing in collaborative problem-solving see a 34% increase in student engagement across STEM and humanities alike." },
      { time: "38:45", timestampSeconds: 2325, speaker: "Alex Nderitu (Host)", text: "What is your final advice for educators listening across Kenya and East Africa today?" },
      { time: "41:10", timestampSeconds: 2470, speaker: "Dr. Angela Mutua", text: "Don't wait for a central directive to innovate in your classroom. Start small, experiment with curiosity, and empower your learners to lead." }
    ],
    relatedCourse: {
      title: "AI in Education: Teacher's Masterclass",
      category: "Professional Development",
      link: "courses.html"
    }
  },
  {
    id: "ep-02",
    slug: "from-teacher-to-learning-facilitator",
    number: "Episode 02",
    episodeNum: 2,
    title: "From Teacher to Learning Facilitator",
    subtitle: "Shifting the pedagogical paradigm from 'sage on the stage' to dynamic learning coach.",
    description: "Curriculum specialist Michael Otieno breaks down how modern educators can gracefully transition from traditional lectures to interactive, student-centered facilitation that sparks active curiosity.",
    category: "Pedagogy",
    tags: ["Pedagogy", "Curriculum", "Teacher Professional Development", "CBC"],
    date: "September 02, 2026",
    isoDate: "2026-09-02",
    duration: "38 min",
    durationSeconds: 2280,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#183AD6",
    coverGradient: "linear-gradient(135deg, #091929 0%, #064E3B 50%, #183AD6 100%)",
    guest: {
      id: "guest-michael-otieno",
      name: "Michael Otieno",
      title: "Curriculum Innovation Specialist & Master Trainer",
      organization: "Center for Educational Transformation",
      bio: "Over 18 years preparing senior educators for CBC transition, specializing in student autonomy, questioning techniques, and collaborative rubric design.",
      avatarBg: "linear-gradient(135deg, #CCFBF1 0%, #99F6E4 100%)",
      accentColor: "#183AD6",
      initials: "MO",
      expertise: ["Facilitation Skills", "CBC Alignment", "Active Learning"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Facilitation requires mastering the art of asking provocative questions rather than supplying immediate answers.",
      "Scaffolding student peer review transforms assessment into a collaborative learning event.",
      "A learning facilitator designs the environment and sets guardrails, allowing learners to navigate productive struggle."
    ],
    classroomActions: {
      tryIt: "Implement 'Think-Pair-Share' with a 3-minute timer during your next introduction to a complex concept.",
      adaptIt: "In multi-grade or crowded classrooms, assign student squad leads who guide small group discussions.",
      transformIt: "Institutionalize peer classroom observations focused on facilitator talk time versus student talk time."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Today on Conversations for a Smarter Future, we delve into the heart of pedagogical transformation with Michael Otieno." },
      { time: "05:10", timestampSeconds: 310, speaker: "Michael Otieno", text: "The moment a teacher stops feeling the burden of having all the answers, classroom energy completely transforms." },
      { time: "18:40", timestampSeconds: 1120, speaker: "Michael Otieno", text: "When you facilitate, you are designing experiences. You become the architect of intellectual discovery." }
    ],
    relatedCourse: {
      title: "Pedagogy & Active Learning Strategies",
      category: "Teaching Mastery",
      link: "courses.html"
    }
  },
  {
    id: "ep-03",
    slug: "ai-in-education-opportunity-or-threat",
    number: "Episode 03",
    episodeNum: 3,
    title: "AI in Education: Opportunity or Threat?",
    subtitle: "Navigating ethics, academic integrity, automated feedback, and genuine student mastery.",
    description: "Brenda Mwangi dives deep into generative AI tools like ChatGPT, Claude, and specialized tutoring engines, discussing how schools can embrace their power without compromising deep cognitive learning.",
    category: "AI",
    tags: ["AI", "Technology", "Ethics", "EdTech"],
    date: "September 05, 2026",
    isoDate: "2026-09-05",
    duration: "47 min",
    durationSeconds: 2820,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#2563EB",
    coverGradient: "linear-gradient(135deg, #091929 0%, #581C87 50%, #2563EB 100%)",
    guest: {
      id: "guest-brenda-mwangi",
      name: "Brenda Mwangi",
      title: "Lead AI Ethics Fellow & Educational Policy Advisor",
      organization: "Kenya EdTech Alliance",
      bio: "Pioneering researcher on generative AI adoption across Sub-Saharan Africa and author of guidelines for transparent academic integrity in schools.",
      avatarBg: "linear-gradient(135deg, #F3EEFF 0%, #DDD6FE 100%)",
      accentColor: "#2563EB",
      initials: "BM",
      expertise: ["Generative AI", "Academic Integrity", "Algorithmic Equity"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Banning AI tools is futile; our duty is teaching transparent citation, critical skepticism, and prompt literacy.",
      "AI provides unprecedented individualized tutoring for concept reinforcement when students study independently.",
      "Evaluating students on their critique and synthesis of AI-generated responses builds higher-order Bloom's taxonomy skills."
    ],
    classroomActions: {
      tryIt: "Have students run an AI prompt on a historical event, print the output, and highlight inaccuracies or missing African perspectives.",
      adaptIt: "Use offline AI models or mobile SMS-based learning chatbots for students without continuous home internet.",
      transformIt: "Create a school-wide AI Acceptable Use Policy co-drafted by educators, students, and parent representatives."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Is Artificial Intelligence an existential threat to authentic homework or the greatest educational democratizer of our time?" },
      { time: "04:12", timestampSeconds: 252, speaker: "Brenda Mwangi", text: "If homework can be solved by a single prompt, the assignment was testing memory retrieval, not understanding." },
      { time: "22:30", timestampSeconds: 1350, speaker: "Brenda Mwangi", text: "We must train students to be editors, evaluators, and creative directors of intelligent systems, not passive consumers." }
    ],
    relatedCourse: {
      title: "Generative AI for Educators Masterclass",
      category: "Emerging Tech",
      link: "courses.html"
    }
  },
  {
    id: "ep-04",
    slug: "beyond-the-textbook",
    number: "Episode 04",
    episodeNum: 4,
    title: "Beyond the Textbook",
    subtitle: "Curating real-world problem sets, open educational resources, and multi-format learning media.",
    description: "James Kamau shares practical blueprints for decoupling curriculum delivery from static textbooks and grounding daily lessons in rich local case studies, podcasts, community projects, and interactive simulations.",
    category: "Curriculum",
    tags: ["Curriculum", "Pedagogy", "Open Education", "Multimedia"],
    date: "September 08, 2026",
    isoDate: "2026-09-08",
    duration: "36 min",
    durationSeconds: 2160,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#D97706",
    coverGradient: "linear-gradient(135deg, #091929 0%, #78350F 50%, #D97706 100%)",
    guest: {
      id: "guest-james-kamau",
      name: "James Kamau",
      title: "Head of Instructional Media",
      organization: "East African Digital Publishers",
      bio: "Over 15 years modernizing publishing pipelines, spearheading interactive digital science kits and localized storytelling across regional school networks.",
      avatarBg: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
      accentColor: "#D97706",
      initials: "JK",
      expertise: ["Digital Publishing", "OER Design", "Content Localization"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Textbooks provide structural scope, but community reality provides emotional and cognitive relevance.",
      "Open Educational Resources (OER) allow teachers to remix high-quality simulations without subscription fees.",
      "Student-created multimedia artifacts (infographics, short audio summaries) demonstrate far deeper mastery than fill-in-the-blank worksheets."
    ],
    classroomActions: {
      tryIt: "Replace one chapter summary with a 2-minute student-recorded voice memo explaining the core lesson to a younger sibling.",
      adaptIt: "Gather local newspapers and trade publications to extract real Kenyan economic data for mathematics lessons.",
      transformIt: "Build a shared cloud repository where teachers across your school deposit localized case studies and project briefs."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Welcome to Episode 04. Today we break through the boundaries of static textbook instruction with James Kamau." },
      { time: "06:15", timestampSeconds: 375, speaker: "James Kamau", text: "When a child in Nakuru reads a word problem about snow in Vermont, cognitive load is wasted on cultural translation. We need localized relevance." }
    ],
    relatedCourse: {
      title: "Instructional Design & Content Creation",
      category: "Content Mastery",
      link: "courses.html"
    }
  },
  {
    id: "ep-05",
    slug: "making-competency-based-learning-work",
    number: "Episode 05",
    episodeNum: 5,
    title: "Making Competency-Based Learning Work",
    subtitle: "Operationalizing rubrics, formative feedback, and community service learning in Kenyan schools.",
    description: "Grace Nyambura offers deep practical clarity on CBC implementation hurdles, assessment portfolios, parental communication, and ensuring that core competencies are genuinely built rather than just checked off on forms.",
    category: "Curriculum",
    tags: ["Curriculum", "CBC", "Pedagogy", "Assessment"],
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    duration: "41 min",
    durationSeconds: 2460,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#2563EB",
    coverGradient: "linear-gradient(135deg, #091929 0%, #1E3A8A 50%, #2563EB 100%)",
    guest: {
      id: "guest-grace-nyambura",
      name: "Grace Nyambura",
      title: "CBC Lead Facilitator & Senior Assessor",
      organization: "National Institute of Curriculum Excellence",
      bio: "Architect of teacher professional development modules for junior school transitions across 12 counties with emphasis on holistic competencies.",
      avatarBg: "linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)",
      accentColor: "#2563EB",
      initials: "GN",
      expertise: ["CBC Rubrics", "Formative Portfolios", "Parent Engagement"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Competency rubrics should be co-constructed with learners so expectations are transparent from day one.",
      "Community Service Learning (CSL) projects are the gold standard for measuring communication and problem-solving in context.",
      "Formative feedback must be forward-looking: tell the student what step to take next, not just what score was achieved."
    ],
    classroomActions: {
      tryIt: "Display a 4-level rubric on your blackboard before starting a project: Developing, Approaching, Meeting, and Exceeding expectations.",
      adaptIt: "Translate assessment criteria into student-friendly 'I Can' statements for junior learners.",
      transformIt: "Shift termly report meetings from teacher-parent conferences to student-led portfolio exhibitions."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "CBC has sparked debates across every living room in Kenya. Grace Nyambura joins us to demystify what makes competency learning truly sing." },
      { time: "08:30", timestampSeconds: 510, speaker: "Grace Nyambura", text: "CBC is not about expensive materials. It's about mindset. An authentic conversation with a local artisan can teach more physics than a bought kit." }
    ],
    relatedCourse: {
      title: "CBC Assessment & Rubric Mastery",
      category: "Curriculum Excellence",
      link: "courses.html"
    }
  },
  {
    id: "ep-06",
    slug: "the-digital-teacher",
    number: "Episode 06",
    episodeNum: 6,
    title: "The Digital Teacher",
    subtitle: "Everyday productivity hacks, cloud workflows, and digital storytelling for educators.",
    description: "Emmanuel Kiprop shares his inspiring journey transforming into a digitally empowered educator, demonstrating how simple free cloud suites, screen recorders, and digital flashcards save hours of grading each week.",
    category: "Technology",
    tags: ["Technology", "ICT", "Teacher Productivity", "Digital Skills"],
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    duration: "35 min",
    durationSeconds: 2100,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#059669",
    coverGradient: "linear-gradient(135deg, #091929 0%, #064E3B 50%, #059669 100%)",
    guest: {
      id: "guest-emmanuel-kiprop",
      name: "Emmanuel Kiprop",
      title: "EdTech Teacher Leader & MIE Fellow",
      organization: "Rift Valley Academy & Kenya Teacher Tech Network",
      bio: "Trained over 4,000 public school teachers on mobile-first classroom automation, digital grading, and Google Workspace for Education.",
      avatarBg: "linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)",
      accentColor: "#059669",
      initials: "EK",
      expertise: ["Cloud Classrooms", "Teacher Productivity", "Mobile Learning"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "A smartphone is a full production studio: voice notes, PDF scanning, and quiz forms streamline 60% of administrative overhead.",
      "Batching digital quiz feedback saves 5+ hours weekly while delivering immediate insights to students.",
      "Digital confidence is built through micro-habits, not one-off high-stress IT certificates."
    ],
    classroomActions: {
      tryIt: "Create a 5-question Google or Microsoft Form exit ticket for tomorrow's class to instantly diagnose concept grasp.",
      adaptIt: "Use offline spreadsheets on school desktop terminals to track student competency milestones.",
      transformIt: "Establish a weekly 30-minute 'Tech Coffee Break' in the staff room where teachers showcase one digital trick they used."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "How does a teacher go from tech-anxious to tech-thriving? Emmanuel Kiprop shares his playbook on The Digital Teacher." },
      { time: "04:50", timestampSeconds: 290, speaker: "Emmanuel Kiprop", text: "When I automated my multiple-choice grading, I gained back my Sunday afternoons. That recharged me to be a far better mentor in the classroom." }
    ],
    relatedCourse: {
      title: "Digital Productivity for Modern Teachers",
      category: "Digital Skills",
      link: "courses.html"
    }
  },
  {
    id: "ep-07",
    slug: "teaching-with-technology-when-resources-are-limited",
    number: "Episode 07",
    episodeNum: 7,
    title: "Teaching with Technology When Resources Are Limited",
    subtitle: "Low-bandwidth solutions, solar power, Raspberry Pi servers, and offline open digital libraries.",
    description: "Faith Chebet shares ingenious, battle-tested solutions for bringing 21st-century digital learning into rural and under-resourced schools where electricity is intermittent and data is scarce.",
    category: "ICT",
    tags: ["ICT", "Innovation", "Equity", "Hardware", "Offline Learning"],
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    duration: "39 min",
    durationSeconds: 2340,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#0284C7",
    coverGradient: "linear-gradient(135deg, #091929 0%, #0C4A6E 50%, #0284C7 100%)",
    guest: {
      id: "guest-faith-chebet",
      name: "Faith Chebet",
      title: "Founder, Offline Learning Labs",
      organization: "Rural Schools Digital Access Initiative",
      bio: "Pioneered deployment of low-power Kolibri offline content servers across 45 off-grid schools in Turkana, Kitui, and Samburu counties.",
      avatarBg: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
      accentColor: "#0284C7",
      initials: "FC",
      expertise: ["Offline EdTech", "Frugal Innovation", "Rural Infrastructure"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Offline server boxes (like Kolibri on Raspberry Pi) deliver Khan Academy, Wikipedia, and simulations with zero ongoing data charges.",
      "Teacher collaboration models allow one connected device to seed learning across an entire school via local Wi-Fi hotspots.",
      "Equity in education requires designing for the lowest-spec device in the most remote setting first."
    ],
    classroomActions: {
      tryIt: "Download one offline interactive PhET science simulation to your phone or laptop and run it on a classroom projector or shared screen.",
      adaptIt: "Print QR codes linking to offline video lectures stored on a local school flash drive or router.",
      transformIt: "Partner with county education boards and community solar providers to establish a solar-powered offline digital hub in your cluster."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Can technology thrive in a classroom with no internet? Faith Chebet proves that resource limits breed incredible educational ingenuity." },
      { time: "07:15", timestampSeconds: 435, speaker: "Faith Chebet", text: "We don't need fiber optic cables to give a child in Lodwar access to world-class interactive mathematics. We need thoughtful offline caching." }
    ],
    relatedCourse: {
      title: "Low-Bandwidth & Offline Classroom Tech",
      category: "EdTech Infrastructure",
      link: "courses.html"
    }
  },
  {
    id: "ep-08",
    slug: "can-robotics-change-how-children-learn",
    number: "Episode 08",
    episodeNum: 8,
    title: "Can Robotics Change How Children Learn?",
    subtitle: "Hands-on coding, maker spaces, problem formulation, and spatial intelligence through robotics.",
    description: "Dr. Dennis Omondi discusses how introducing basic robotics kits, microcontrollers, and cardboard prototypes demystifies computational thinking and sparks genuine love for engineering in boys and girls alike.",
    category: "Technology",
    tags: ["Technology", "Innovation", "Robotics", "STEM", "Coding"],
    date: "September 20, 2026",
    isoDate: "2026-09-20",
    duration: "43 min",
    durationSeconds: 2580,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#EA580C",
    coverGradient: "linear-gradient(135deg, #091929 0%, #7C2D12 50%, #EA580C 100%)",
    guest: {
      id: "guest-dennis-omondi",
      name: "Dr. Dennis Omondi",
      title: "Director of STEM Innovation & Robotics Education",
      organization: "AfroBotics Kenya",
      bio: "Mechanical engineer and educator who has coached Kenya's national youth robotics teams to international titles, designing affordable kits made from e-waste.",
      avatarBg: "linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)",
      accentColor: "#EA580C",
      initials: "DO",
      expertise: ["Robotics & IoT", "Maker Pedagogy", "Girls in STEM"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Robotics teaches failure resilience: when code fails, students re-examine logic rather than feeling personally judged.",
      "Cardboard, rubber bands, and $3 micro:bit boards teach fundamental physics better than passive textbook diagrams.",
      "Early robotics programs close gender divides in STEM when framed around community problem-solving (e.g. automated plant watering)."
    ],
    classroomActions: {
      tryIt: "Introduce a 'paper circuitry' challenge using copper tape and coin cell batteries to light up an LED in student art projects.",
      adaptIt: "Use block-based Scratch or MakeCode simulators on any web browser before buying physical hardware.",
      transformIt: "Inaugurate an annual inter-school Maker Fair where students present working physical models solving local community problems."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Robotics in primary and secondary schools is no longer science fiction. Dr. Dennis Omondi joins us to unpack the transformative power of robotics." },
      { time: "06:40", timestampSeconds: 400, speaker: "Dr. Dennis Omondi", text: "When a 12-year-old programs a tiny motor to rotate when humidity drops, they aren't just learning code. They are learning that they can alter reality." }
    ],
    relatedCourse: {
      title: "Robotics & Computational Thinking in CBC",
      category: "STEM Innovation",
      link: "courses.html"
    }
  },
  {
    id: "ep-09",
    slug: "assessment-beyond-the-exam",
    number: "Episode 09",
    episodeNum: 9,
    title: "Assessment Beyond the Exam",
    subtitle: "Authentic evaluation, self-reflection, psychometric tracking, and portfolio-based validation.",
    description: "Prof. Beatrice Achieng examines why terminal standardized examinations fail to capture human capability and how progressive schools are pioneering continuous, holistic assessment that honors diverse talents.",
    category: "Leadership",
    tags: ["Leadership", "Curriculum", "Assessment", "Education Policy"],
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    duration: "40 min",
    durationSeconds: 2400,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#7C3AED",
    coverGradient: "linear-gradient(135deg, #091929 0%, #4C1D95 50%, #7C3AED 100%)",
    guest: {
      id: "guest-beatrice-achieng",
      name: "Prof. Beatrice Achieng",
      title: "Dean of Educational Measurement",
      organization: "Strathmore Institute of Education",
      bio: "Global authority on authentic assessment, psychometric modeling, and alternative credentialing systems for African secondary and tertiary institutions.",
      avatarBg: "linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)",
      accentColor: "#7C3AED",
      initials: "BA",
      expertise: ["Authentic Assessment", "Psychometrics", "Institutional Leadership"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "Standardized exams measure test-taking speed and rote memorization, often obscuring creative and leadership competencies.",
      "Digital portfolios capture multi-year growth, showing not just finished products but revisions and reflections.",
      "Educational leadership must align institutional rewards with holistic learner growth rather than single exam mean scores."
    ],
    classroomActions: {
      tryIt: "Dedicate the final 5 minutes of each project to student self-evaluation: 'What was hardest, and how did I overcome it?'",
      adaptIt: "Use visual progress tracking boards where learners move badges as they master micro-skills.",
      transformIt: "Implement a digital portfolio requirement for graduation that students present to a community panel."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "What happens when we measure what truly matters instead of just what is easy to grade? Prof. Beatrice Achieng explores Assessment Beyond the Exam." },
      { time: "11:25", timestampSeconds: 685, speaker: "Prof. Beatrice Achieng", text: "An exam gives you a snapshot. A portfolio gives you a documentary film of intellectual growth. Which would you hire on?" }
    ],
    relatedCourse: {
      title: "Educational Assessment & Leadership",
      category: "Institutional Advisory",
      link: "courses.html"
    }
  },
  {
    id: "ep-10",
    slug: "what-will-the-teacher-of-2035-look-like",
    number: "Episode 10",
    episodeNum: 10,
    title: "What Will the Teacher of 2035 Look Like?",
    subtitle: "Synthesizing AI co-pilots, human empathy, continuous micro-credentialing, and lifelong mentorship.",
    description: "In this visionary capstone conversation, Prof. Julius Kariuki maps out the evolving role of the educator over the next decade—dispelling fear of obsolescence and showcasing why compassionate human educators will be more vital than ever.",
    category: "Leadership",
    tags: ["Leadership", "Innovation", "Future of Work", "Pedagogy"],
    date: "September 26, 2026",
    isoDate: "2026-09-26",
    duration: "46 min",
    durationSeconds: 2760,
    audioUrl: "https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    videoThumbnail: "assets/images/founder_alex.jpg",
    featured: false,
    themeColor: "#E11D48",
    coverGradient: "linear-gradient(135deg, #091929 0%, #881337 50%, #E11D48 100%)",
    guest: {
      id: "guest-julius-kariuki",
      name: "Prof. Julius Kariuki",
      title: "Author & Future of Learning Strategist",
      organization: "African Education Futures Think Tank",
      bio: "Distinguished researcher and author on 21st-century educational paradigms, advising governments across Africa on long-term human capital roadmaps.",
      avatarBg: "linear-gradient(135deg, #FFE4E6 0%, #FECDD3 100%)",
      accentColor: "#E11D48",
      initials: "JK",
      expertise: ["Future Foresight", "Teacher Transformation", "Strategic Policy"],
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    takeaways: [
      "The educator of 2035 will be an empathy anchor, community connector, and personal learning curator.",
      "Routine knowledge delivery will be automated, elevating teachers to ethical guides and meta-cognition mentors.",
      "Continuous micro-credentialing will replace static one-off degree milestones for teacher career advancement."
    ],
    classroomActions: {
      tryIt: "Spend 10 minutes this Friday doing a one-on-one check-in with two students focused entirely on their passions rather than academic grades.",
      adaptIt: "Incorporate emotional intelligence and active listening exercises into your regular morning homeroom routines.",
      transformIt: "Create an institutional learning roadmap investing 5% of your professional development budget in future-readiness foresight."
    },
    transcript: [
      { time: "00:00", timestampSeconds: 0, speaker: "Alex Nderitu (Host)", text: "Welcome to Episode 10 of Conversations for a Smarter Future. We close this series by casting our gaze forward to 2035 with Prof. Julius Kariuki." },
      { time: "05:40", timestampSeconds: 340, speaker: "Prof. Julius Kariuki", text: "Machines calculate; humans care. The more technology permeates the classroom, the more precious and irreplaceable the teacher's empathy becomes." },
      { time: "24:15", timestampSeconds: 1455, speaker: "Prof. Julius Kariuki", text: "The teacher of 2035 is not obsolete. They are elevated to the highest calling in society: helping human beings discover who they are." }
    ],
    relatedCourse: {
      title: "Future of Education Strategic Leadership",
      category: "Executive Strategy",
      link: "courses.html"
    }
  }
];

/**
 * Guest directory for the "Meet Our Guests" section
 */
const PODCAST_GUESTS = [
  {
    id: "guest-wanjiku-njoroge",
    name: "Dr. Wanjiku Njoroge",
    title: "Director of Digital Literacy & CBC Innovation",
    organization: "Kenya Digital Skills Network",
    bio: "Digital education specialist who has designed school-wide digital fluency frameworks and teacher coaching toolkits across 28 Kenyan counties.",
    avatarBg: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
    accentColor: "#2563EB",
    initials: "WN",
    expertise: ["Digital Literacy", "CBC Core Competencies", "Cloud Fluency"],
    featuredEpisodes: ["S2 · Ep 01: Digital Literacy Skills Every Educator & Learner Needs Today"],
    featuredEpisodeId: "ep-dl-01",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-samuel-ochieng",
    name: "Samuel Ochieng",
    title: "Child Online Protection Specialist",
    organization: "East Africa Safer Internet Alliance",
    bio: "Leads safer-internet workshops for headteachers, guidance counselors, and parent associations across Kenya, focusing on proactive youth safeguarding.",
    avatarBg: "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
    accentColor: "#15803D",
    initials: "SO",
    expertise: ["Safe Internet Use", "Child Online Protection", "Cyberbullying Response"],
    featuredEpisodes: ["S2 · Ep 02: Safe Internet Use: Protecting Learners from Online Risks"],
    featuredEpisodeId: "ep-dl-02",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-faith-mutindi",
    name: "Adv. Faith Mutindi",
    title: "Data Privacy Counsel & EdTech Compliance Advisor",
    organization: "Nairobi Privacy & Governance Lab",
    bio: "Advises Kenyan schools, universities, and EdTech startups on Office of the Data Protection Commissioner (ODPC) registration, child data consent, and breach prevention.",
    avatarBg: "linear-gradient(135deg, #F3EEFF 0%, #DDD6FE 100%)",
    accentColor: "#7C3AED",
    initials: "FM",
    expertise: ["Kenya Data Protection Act", "Learner Privacy", "Password Hygiene"],
    featuredEpisodes: ["S2 · Ep 03: Data Privacy & Protection: Safeguarding Learners & School Data"],
    featuredEpisodeId: "ep-dl-03",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-peter-kipchumba",
    name: "Rev. Peter Kipchumba",
    title: "Digital Ethics Educator & Student Wellbeing Lead",
    organization: "Values-First Digital Schools Kenya",
    bio: "Curriculum author and school chaplain integrating Ubuntu values, empathy, and positive digital citizenship into Kenyan upper-primary and secondary character programmes.",
    avatarBg: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
    accentColor: "#0284C7",
    initials: "PK",
    expertise: ["Digital Citizenship", "Online Ethics", "Digital Footprints"],
    featuredEpisodes: ["S2 · Ep 04: Raising Responsible Digital Citizens: Ethics, Empathy & Digital Footprints"],
    featuredEpisodeId: "ep-dl-04",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-lydia-wambui",
    name: "Lydia Wambui",
    title: "Fact-Checking Editor & Media Literacy Trainer",
    organization: "Africa Verify Education Desk",
    bio: "Journalist and media literacy educator training teachers and youth across East Africa to combat disinformation, viral hoaxes, and synthetic AI manipulation.",
    avatarBg: "linear-gradient(135deg, #FEF9C3 0%, #FDE68A 100%)",
    accentColor: "#B45309",
    initials: "LW",
    expertise: ["Media Literacy", "Fact-Checking", "AI Deepfake Awareness"],
    featuredEpisodes: ["S2 · Ep 05: Media Literacy, Misinformation & AI Deepfakes in the Classroom"],
    featuredEpisodeId: "ep-dl-05",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-kevin-mwenda",
    name: "Eng. Kevin Mwenda",
    title: "School Network Security Architect",
    organization: "SecureCampus Africa",
    bio: "Cybersecurity engineer helping schools, TVETs, and training institutes secure Wi-Fi networks, prevent ransomware, and build practical cyber-hygiene cultures.",
    avatarBg: "linear-gradient(135deg, #FFE4E6 0%, #FECDD3 100%)",
    accentColor: "#E11D48",
    initials: "KM",
    expertise: ["Cyber Hygiene", "School Network Security", "Digital Wellbeing"],
    featuredEpisodes: ["S2 · Ep 06: Cybersecurity Hygiene & Digital Wellbeing for Kenyan Campuses"],
    featuredEpisodeId: "ep-dl-06",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-angela-mutua",
    name: "Dr. Angela Mutua",
    title: "Senior AI Researcher & EdTech Advisor",
    organization: "African Institute for Future Intelligence",
    bio: "Advising national education ministries and UNESCO on ethical AI frameworks and inclusive digital learning design across East Africa.",
    avatarBg: "linear-gradient(135deg, #EEF2FF 0%, #DBEAFE 100%)",
    accentColor: "#2563EB",
    initials: "AM",
    expertise: ["AI Ethics", "Learning Design", "Curriculum Strategy"],
    featuredEpisodes: ["Episode 01: Is the Classroom Ready for the Future?"],
    featuredEpisodeId: "ep-01",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-michael-otieno",
    name: "Michael Otieno",
    title: "Curriculum Innovation Specialist & Master Trainer",
    organization: "Center for Educational Transformation",
    bio: "Over 18 years preparing senior educators for CBC transition, specializing in student autonomy, questioning techniques, and rubric design.",
    avatarBg: "linear-gradient(135deg, #CCFBF1 0%, #99F6E4 100%)",
    accentColor: "#183AD6",
    initials: "MO",
    expertise: ["Facilitation Skills", "CBC Alignment", "Active Learning"],
    featuredEpisodes: ["Episode 02: From Teacher to Learning Facilitator"],
    featuredEpisodeId: "ep-02",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-brenda-mwangi",
    name: "Brenda Mwangi",
    title: "Lead AI Ethics Fellow & Educational Policy Advisor",
    organization: "Kenya EdTech Alliance",
    bio: "Pioneering researcher on generative AI adoption and transparent academic integrity standards for primary, secondary, and tertiary institutions.",
    avatarBg: "linear-gradient(135deg, #F3EEFF 0%, #DDD6FE 100%)",
    accentColor: "#2563EB",
    initials: "BM",
    expertise: ["Generative AI", "Academic Integrity", "Algorithmic Equity"],
    featuredEpisodes: ["Episode 03: AI in Education: Opportunity or Threat?"],
    featuredEpisodeId: "ep-03",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-james-kamau",
    name: "James Kamau",
    title: "Head of Instructional Media",
    organization: "East African Digital Publishers",
    bio: "Over 15 years modernizing publishing pipelines, spearheading interactive digital science kits, and localized storytelling across regional school networks.",
    avatarBg: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
    accentColor: "#D97706",
    initials: "JK",
    expertise: ["Digital Publishing", "OER Design", "Content Localization"],
    featuredEpisodes: ["Episode 04: Beyond the Textbook"],
    featuredEpisodeId: "ep-04",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-grace-nyambura",
    name: "Grace Nyambura",
    title: "CBC Lead Facilitator & Senior Assessor",
    organization: "National Institute of Curriculum Excellence",
    bio: "Architect of teacher professional development modules for junior school transitions across 12 counties with emphasis on holistic competencies.",
    avatarBg: "linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)",
    accentColor: "#2563EB",
    initials: "GN",
    expertise: ["CBC Rubrics", "Formative Portfolios", "Parent Engagement"],
    featuredEpisodes: ["Episode 05: Making Competency-Based Learning Work"],
    featuredEpisodeId: "ep-05",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-emmanuel-kiprop",
    name: "Emmanuel Kiprop",
    title: "EdTech Teacher Leader & MIE Fellow",
    organization: "Rift Valley Academy & Kenya Teacher Tech Network",
    bio: "Trained over 4,000 public school teachers on mobile-first classroom automation, digital grading, and Google Workspace for Education.",
    avatarBg: "linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)",
    accentColor: "#059669",
    initials: "EK",
    expertise: ["Cloud Classrooms", "Teacher Productivity", "Mobile Learning"],
    featuredEpisodes: ["Episode 06: The Digital Teacher"],
    featuredEpisodeId: "ep-06",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-faith-chebet",
    name: "Faith Chebet",
    title: "Founder, Offline Learning Labs",
    organization: "Rural Schools Digital Access Initiative",
    bio: "Pioneered deployment of low-power Kolibri offline content servers across 45 off-grid schools in Turkana, Kitui, and Samburu counties.",
    avatarBg: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
    accentColor: "#0284C7",
    initials: "FC",
    expertise: ["Offline EdTech", "Frugal Innovation", "Rural Infrastructure"],
    featuredEpisodes: ["Episode 07: Teaching with Technology When Resources Are Limited"],
    featuredEpisodeId: "ep-07",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-dennis-omondi",
    name: "Dr. Dennis Omondi",
    title: "Director of STEM Innovation & Robotics Education",
    organization: "AfroBotics Kenya",
    bio: "Mechanical engineer and educator who has coached Kenya's national youth robotics teams to international titles, designing affordable kits made from e-waste.",
    avatarBg: "linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)",
    accentColor: "#EA580C",
    initials: "DO",
    expertise: ["Robotics & IoT", "Maker Pedagogy", "Girls in STEM"],
    featuredEpisodes: ["Episode 08: Can Robotics Change How Children Learn?"],
    featuredEpisodeId: "ep-08",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-beatrice-achieng",
    name: "Prof. Beatrice Achieng",
    title: "Dean of Educational Measurement",
    organization: "Strathmore Institute of Education",
    bio: "Global authority on authentic assessment, psychometric modeling, and alternative credentialing systems for African secondary and tertiary institutions.",
    avatarBg: "linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)",
    accentColor: "#7C3AED",
    initials: "BA",
    expertise: ["Authentic Assessment", "Psychometrics", "Institutional Leadership"],
    featuredEpisodes: ["Episode 09: Assessment Beyond the Exam"],
    featuredEpisodeId: "ep-09",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "guest-julius-kariuki",
    name: "Prof. Julius Kariuki",
    title: "Author & Future of Learning Strategist",
    organization: "African Education Futures Think Tank",
    bio: "Distinguished researcher and author on 21st-century educational paradigms, advising governments across Africa on long-term human capital roadmaps.",
    avatarBg: "linear-gradient(135deg, #FFE4E6 0%, #FECDD3 100%)",
    accentColor: "#E11D48",
    initials: "JK",
    expertise: ["Future Foresight", "Teacher Transformation", "Strategic Policy"],
    featuredEpisodes: ["Episode 10: What Will the Teacher of 2035 Look Like?"],
    featuredEpisodeId: "ep-10",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com"
  }
];
