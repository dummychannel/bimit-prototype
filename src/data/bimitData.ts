export interface ProgramTrack {
  id: string;
  title: string;
  shortTitle: string;
  level: "Postgraduate" | "Skill Certification" | "Executive";
  mode: "Full-Time Campus" | "Industry Blended";
  duration: string;
  affiliation: string;
  description: string;
  highlights: string[];
  careers: string[];
  iconName:
    | "Briefcase"
    | "TrendingUp"
    | "Users"
    | "Cpu"
    | "ShieldCheck"
    | "BarChart3"
    | "Globe"
    | "Award"
    | "Layers";
  accentColor: string;
}

export interface Recruiter {
  name: string;
  sector: "BFSI" | "IT & Tech" | "FMCG & Telecom";
  tagline: string;
  accent: string;
}

export interface NewsEvent {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
  category: "Placement" | "Academics" | "Workshop" | "Campus";
}

export interface ValuePillar {
  letter: string;
  word: string;
  color: string;
  subtitle: string;
  description: string;
}

export const INSTITUTE_INFO = {
  shortName: "BIMIT",
  fullName: "Bhubaneswar Institute of Management and Information Technology",
  established: "1995",
  jeeCode: "BIM",
  approval: "Approved by AICTE, New Delhi",
  affiliation: "Affiliated to Biju Patnaik University of Technology (BPUT), Odisha",
  phone: "0674-2582001",
  admissionsPhone: "+91 674-2582001",
  email: "admissions@bimit.in",
  address:
    "Prasnagarbha, Plot No. S-3/68, 69 & 83, Sector-A, Zone-B, Mancheswar Industrial Estate, Bhubaneswar – 751010, Odisha, India",
};

export const ANNOUNCEMENTS = [
  "Congratulations to our MBA students on securing corporate placements across BFSI, IT & FMCG sectors!",
  "Admissions Open for MBA Batch 2026–28 | OJEE / MAT / CAT / XAT Counseling | JEE Code: BIM",
  "30+ Years of Value-Based Management Excellence (Est. 1995) — Approved by AICTE & Affiliated to BPUT",
  "Upcoming Seminar: FinTech Analytics, Enterprise Systems & Ethical Corporate Leadership at Mancheswar Campus",
];

export const HERO_STEPS = [
  {
    id: "head",
    step: "01",
    label: "THINK SHARP",
    sub: "Analytical & BPUT Rigor",
    detail:
      "Master Finance, Marketing, HR & IT Systems with structured BPUT curriculum and management case labs.",
    badgeBg: "bg-blue-600",
    ring: "border-blue-500/40 bg-blue-50",
  },
  {
    id: "hand",
    step: "02",
    label: "BUILD SKILL",
    sub: "Labs & Industry Immersion",
    detail:
      "Hands-on analytics workshops, summer internships in Bhubaneswar's industrial hub, and corporate mock drills.",
    badgeBg: "bg-amber-600",
    ring: "border-amber-500/40 bg-amber-50",
  },
  {
    id: "heart",
    step: "03",
    label: "LEAD ETHICALLY",
    sub: "Character & Purpose",
    detail:
      "Value-based leadership rooted in integrity, discipline, and social responsibility for lasting impact.",
    badgeBg: "bg-indigo-600",
    ring: "border-indigo-500/40 bg-indigo-50",
  },
];

export const WORLD_TABS = [
  {
    id: "head",
    label: "01 · Academic Rigor (Head)",
    headline: "BPUT-Aligned Management & Modern IT Fluency",
    body: "BIMIT pairs Biju Patnaik University of Technology's comprehensive 2-year MBA curriculum with quantitative analytics, financial modeling, and hands-on IT lab practice.",
    points: [
      "AICTE approved 2-year full-time postgraduate MBA",
      "Specializations in Finance, Marketing, HR & Systems",
      "High-speed Wi-Fi Computer Lab & central management library",
    ],
  },
  {
    id: "hand",
    label: "02 · Corporate Readiness (Hand)",
    headline: "Industry Immersion in Bhubaneswar's Growth Corridor",
    body: "Located inside Mancheswar Industrial Estate, BIMIT bridges classroom concepts with live summer internships, corporate talks, aptitude drills, and mock interviews.",
    points: [
      "Dedicated Placement Cell with GD/PI & resume bootcamps",
      "Regular corporate seminars, industrial tours & live projects",
      "Separate boys' & girls' hostels plus city shuttle transport",
    ],
  },
  {
    id: "heart",
    label: "03 · Value Pedagogy (Heart)",
    headline: "Character-Driven Leadership Rooted in Integrity",
    body: "Inspired by the educational philosophy of Bhagawan Sri Sathya Sai Baba, BIMIT nurtures intellect alongside human values—preparing leaders who elevate both business and society.",
    points: [
      "Holistic Head, Heart & Hand personality development model",
      "Ethics workshops, community service & disciplined campus life",
      "Supportive alumni network serving across Indian enterprises",
    ],
  },
];

export const BENCHMARK_STATS = [
  { value: 1995, suffix: "", label: "Year Established", prefix: "Est. " },
  { value: 30, suffix: "+", label: "Years of Legacy" },
  { value: 4, suffix: "", label: "MBA Specializations" },
  { value: 100, suffix: "%", label: "Placement Guidance" },
  { value: 50, suffix: "+", label: "Corporate & Alumni Ties*" },
];

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    id: "mba-finance",
    title: "MBA in Finance & Banking",
    shortTitle: "Finance & Banking",
    level: "Postgraduate",
    mode: "Full-Time Campus",
    duration: "2 Years (4 Semesters)",
    affiliation: "AICTE Approved · BPUT Affiliated",
    description:
      "Equips future financial leaders with corporate valuation, banking operations, investment analysis, and risk governance skills.",
    highlights: [
      "Corporate Finance & Portfolio Management",
      "Banking Operations, FinTech & Credit Risk",
      "Financial Modeling & Spreadsheet Labs",
    ],
    careers: ["Financial Analyst", "Relationship Manager", "Credit & Risk Officer"],
    iconName: "TrendingUp",
    accentColor: "from-blue-600 to-indigo-700",
  },
  {
    id: "mba-marketing",
    title: "MBA in Marketing & Brand Strategy",
    shortTitle: "Marketing Management",
    level: "Postgraduate",
    mode: "Full-Time Campus",
    duration: "2 Years (4 Semesters)",
    affiliation: "AICTE Approved · BPUT Affiliated",
    description:
      "Combines consumer behavior insights, digital marketing, distribution strategy, and B2B sales leadership.",
    highlights: [
      "Consumer Behavior & Market Research",
      "Digital Marketing & Brand Architecture",
      "Retail, FMCG & Field Market Projects",
    ],
    careers: ["Brand Executive", "Business Development Lead", "Digital Strategist"],
    iconName: "Globe",
    accentColor: "from-sky-500 to-blue-700",
  },
  {
    id: "mba-hr",
    title: "MBA in Human Resource Management",
    shortTitle: "Human Resources",
    level: "Postgraduate",
    mode: "Full-Time Campus",
    duration: "2 Years (4 Semesters)",
    affiliation: "AICTE Approved · BPUT Affiliated",
    description:
      "Develops people-first organizational strategists skilled in talent acquisition, labor law, OD, and ethical culture building.",
    highlights: [
      "Talent Acquisition & Performance Systems",
      "Industrial Relations & Labor Legislation",
      "Value-Driven Organizational Leadership",
    ],
    careers: ["HR Business Partner", "Talent Acquisition Lead", "OD Specialist"],
    iconName: "Users",
    accentColor: "from-amber-500 to-amber-700",
  },
  {
    id: "mba-systems",
    title: "MBA in Systems & Information Technology",
    shortTitle: "Systems & IT",
    level: "Postgraduate",
    mode: "Full-Time Campus",
    duration: "2 Years (4 Semesters)",
    affiliation: "AICTE Approved · BPUT Affiliated",
    description:
      "Bridges enterprise software, ERP workflows, data analytics, and IT project management for tech-enabled enterprises.",
    highlights: [
      "Enterprise Systems, DBMS & Cloud Concepts",
      "Business Intelligence & Data Analytics",
      "IT Consulting & Agile Delivery Management",
    ],
    careers: ["Business Analyst", "IT Project Coordinator", "ERP Consultant"],
    iconName: "Cpu",
    accentColor: "from-indigo-600 to-blue-800",
  },
  {
    id: "skill-analytics",
    title: "Applied Business Analytics & Excel Lab",
    shortTitle: "Business Analytics",
    level: "Skill Certification",
    mode: "Industry Blended",
    duration: "Semester Add-on",
    affiliation: "BIMIT Career Readiness Cell",
    description:
      "Hands-on quantitative decision-making workshops inside BIMIT's Computer Lab using spreadsheets, dashboards, and visualization.",
    highlights: [
      "Dashboarding & KPI Reporting",
      "Statistical Forecasting for Managers",
      "Live Dataset Case Presentations",
    ],
    careers: ["Operations Analyst", "MIS Executive", "Consulting Associate"],
    iconName: "BarChart3",
    accentColor: "from-sky-500 to-amber-600",
  },
  {
    id: "skill-placement",
    title: "Corporate Readiness & Soft Skills Finishing",
    shortTitle: "Placement Readiness",
    level: "Skill Certification",
    mode: "Full-Time Campus",
    duration: "4 Semesters Continuous",
    affiliation: "BIMIT Placement Cell",
    description:
      "Intensive communication, GD/PI simulation, aptitude mastery, and executive presence mentoring from Day 1.",
    highlights: [
      "Mock Group Discussions & Panel Interviews",
      "Aptitude, Quantitative & Verbal Drills",
      "Resume Architecture & LinkedIn Positioning",
    ],
    careers: ["Campus Placement Track", "Management Trainee", "Corporate Associate"],
    iconName: "Briefcase",
    accentColor: "from-blue-500 to-cyan-600",
  },
  {
    id: "exec-values",
    title: "Ethical Leadership & Value Pedagogy",
    shortTitle: "Values & Leadership",
    level: "Executive",
    mode: "Full-Time Campus",
    duration: "Integrated Module",
    affiliation: "Education for Life Initiative",
    description:
      "Signature BIMIT immersion blending timeless Indian spiritual wisdom with corporate ethics and servant leadership.",
    highlights: [
      "Head, Heart & Hand Experiential Sessions",
      "Corporate Governance & Social Responsibility",
      "Mindfulness, Stress Mastery & Character Lab",
    ],
    careers: ["Ethical Executive", "Social Enterprise Leader", "Team Mentor"],
    iconName: "ShieldCheck",
    accentColor: "from-amber-600 to-yellow-700",
  },
  {
    id: "exec-entrepreneurship",
    title: "Entrepreneurship & MSME Venture Cell",
    shortTitle: "Venture & MSME",
    level: "Executive",
    mode: "Industry Blended",
    duration: "Workshop Series",
    affiliation: "BIMIT Innovation Forum",
    description:
      "Guides aspiring founders in business plan formulation, Odisha startup ecosystem linkages, and lean venture economics.",
    highlights: [
      "Business Model Canvas & Pitch Decks",
      "MSME Financing & Regulatory Literacy",
      "Mancheswar Industrial Estate Field Mentorship",
    ],
    careers: ["Startup Founder", "Family Business Successor", "Venture Consultant"],
    iconName: "Layers",
    accentColor: "from-sky-600 to-indigo-700",
  },
  {
    id: "exec-ojee",
    title: "OJEE / Entrance Counseling & Bridge Track",
    shortTitle: "Admissions Bridge",
    level: "Executive",
    mode: "Industry Blended",
    duration: "Pre-Induction",
    affiliation: "JEE Code: BIM",
    description:
      "Dedicated guidance for OJEE, MAT, CAT, and XAT aspirants navigating counseling, scholarships, and MBA orientation.",
    highlights: [
      "OJEE Counseling Desk (Code: BIM)",
      "Foundation Bridge in Accounting & IT",
      "Scholarship & Education Loan Assistance",
    ],
    careers: ["Incoming MBA Cohort", "Lateral & Working Graduates"],
    iconName: "Award",
    accentColor: "from-slate-700 to-blue-900",
  },
];

export const WHY_BIMIT_CARDS = [
  {
    badge: "Heritage · Est. 1995",
    title: "30+ Years of Trusted Management Education",
    subtitle: "AICTE Approved · BPUT Affiliated · JEE Code: BIM",
    description:
      "One of Bhubaneswar's established management institutions, building disciplined business professionals with an active alumni footprint since 1995.",
    cta: "Explore Our Legacy",
    href: "#philosophy",
    accent: "border-t-blue-600",
    badgeStyle: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    badge: "Career Acceleration",
    title: "Industry-Integrated Placement Ecosystem",
    subtitle: "Mancheswar Industrial Hub Advantage",
    description:
      "Structured pre-placement talks, mock interview drills, corporate internships, and active recruiting links across BFSI, IT consulting, telecom, and FMCG.",
    cta: "View Placement Track",
    href: "#placements",
    accent: "border-t-amber-500",
    badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    badge: "Holistic Pedagogy",
    title: "Head, Heart & Hand Value-Based Learning",
    subtitle: "Intellect Blended with Character & Service",
    description:
      "Guided by the 'Education for Life' philosophy, students cultivate analytical rigor alongside integrity, empathy, and purposeful leadership.",
    cta: "Discover Our Values",
    href: "#philosophy",
    accent: "border-t-indigo-600",
    badgeStyle: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

export const RECRUITERS: Recruiter[] = [
  { name: "HDFC Bank", sector: "BFSI", tagline: "Banking & Financial Services", accent: "#004c8f" },
  { name: "GSK", sector: "FMCG & Telecom", tagline: "Consumer Healthcare", accent: "#e85d24" },
  { name: "ICICI Bank", sector: "BFSI", tagline: "Retail & Corporate Banking", accent: "#b02a30" },
  { name: "TCS", sector: "IT & Tech", tagline: "IT Services & Consulting", accent: "#1d4ed8" },
  { name: "Infosys", sector: "IT & Tech", tagline: "Digital & Enterprise Tech", accent: "#007cc3" },
  { name: "SBI Life", sector: "BFSI", tagline: "Insurance & Wealth", accent: "#1e3a8a" },
  { name: "Airtel", sector: "FMCG & Telecom", tagline: "Telecom & Enterprise", accent: "#dc2626" },
  { name: "IDBI Bank", sector: "BFSI", tagline: "Development & Commercial Bank", accent: "#00836c" },
  { name: "Wipro", sector: "IT & Tech", tagline: "Technology & Operations", accent: "#4338ca" },
  { name: "Axis Bank", sector: "BFSI", tagline: "Private Sector Banking", accent: "#97144d" },
];

export const BIMIT_PILLARS: ValuePillar[] = [
  {
    letter: "B",
    word: "Business Acumen",
    color: "bg-blue-600",
    subtitle: "Analytical & Strategic Rigor",
    description:
      "Case-driven mastery of finance, marketing, operations, and organizational strategy aligned with BPUT standards.",
  },
  {
    letter: "I",
    word: "Integrity First",
    color: "bg-sky-600",
    subtitle: "Character Before Commerce",
    description:
      "Rooted in the timeless truth that commerce without morality and knowledge without application fail society.",
  },
  {
    letter: "M",
    word: "Modern IT Fluency",
    color: "bg-amber-600",
    subtitle: "Systems & Digital Readiness",
    description:
      "Hands-on computer labs, MIS analytics, and technology fluency tailored for modern data-driven enterprises.",
  },
  {
    letter: "I",
    word: "Industry Immersion",
    color: "bg-indigo-600",
    subtitle: "Practical Corporate Exposure",
    description:
      "Summer internships, executive guest lectures, and corporate readiness drills led by our Placement Cell.",
  },
  {
    letter: "T",
    word: "Transformative Service",
    color: "bg-amber-500",
    subtitle: "Head, Heart & Hand",
    description:
      "Balanced physical, intellectual, emotional, and spiritual growth inspired by Bhagawan Sri Sathya Sai Baba.",
  },
];

export const NEWS_EVENTS: NewsEvent[] = [
  {
    id: "evt-1",
    tag: "Placements",
    date: "Academic Session 2026",
    title: "Pre-Placement Workshops & Corporate Mock Interviews",
    summary:
      "Final-year MBA students completed multi-round panel interviews, aptitude assessments, and corporate communication mentoring ahead of BFSI & IT drives.",
    category: "Placement",
  },
  {
    id: "evt-2",
    tag: "Admissions",
    date: "OJEE · Code: BIM",
    title: "MBA 2026–28 Counseling & Campus Guidance Desk Open",
    summary:
      "Prospective candidates can connect with the BIMIT Admissions Cell for OJEE choice-locking guidance, specialization counseling, and hostel queries.",
    category: "Academics",
  },
  {
    id: "evt-3",
    tag: "Workshop",
    date: "Value Pedagogy",
    title: "Seminar on Ethical Governance & Sustainable Business",
    summary:
      "Industry leaders and BPUT faculty explored how value-based leadership strengthens corporate resilience in modern technology and financial sectors.",
    category: "Workshop",
  },
  {
    id: "evt-4",
    tag: "Campus Life",
    date: "Mancheswar Campus",
    title: "Computer Lab & Digital Management Resource Upgrade",
    summary:
      "Expanded workstation labs with high-speed Wi-Fi and analytics tooling empower Systems & Finance cohorts to run live simulations.",
    category: "Campus",
  },
];

export const CAMPUS_GALLERY = [
  {
    id: "lab",
    title: "IT & Computer Laboratory",
    subtitle: "High-speed networked workstations for Systems, Analytics & Financial Modeling",
    badge: "Tech Infrastructure",
    span: "md:col-span-2 md:row-span-2",
    accent: "from-blue-700 via-blue-800 to-indigo-900",
    stats: "Wi-Fi Enabled · Practical Labs",
  },
  {
    id: "library",
    title: "Central Management Library",
    subtitle: "Curated journals, business periodicals, BPUT texts & digital reading space",
    badge: "Knowledge Hub",
    span: "",
    accent: "from-sky-600 via-sky-700 to-blue-800",
    stats: "Print + Digital Resources",
  },
  {
    id: "seminar",
    title: "Executive Seminar Hall",
    subtitle: "Hosting corporate talks, pre-placement sessions & academic conferences",
    badge: "Leadership Forum",
    span: "",
    accent: "from-indigo-600 via-indigo-700 to-slate-800",
    stats: "AV Equipped · Guest Talks",
  },
  {
    id: "hostel",
    title: "Boys' & Girls' Hostels",
    subtitle: "Safe residential boarding with dining, recreation & calm study environment",
    badge: "Residential Life",
    span: "",
    accent: "from-amber-600 via-amber-700 to-orange-800",
    stats: "AC / Non-AC · Hygienic Dining",
  },
  {
    id: "transport",
    title: "City Shuttle & Sports",
    subtitle: "Dedicated buses connecting Bhubaneswar stations plus indoor & outdoor sports",
    badge: "Student Amenities",
    span: "",
    accent: "from-cyan-700 via-sky-800 to-slate-900",
    stats: "Bhubaneswar City Coverage",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Institute",
    links: [
      { label: "About BIMIT (Est. 1995)", href: "#about" },
      { label: "Director's Foreword", href: "#philosophy" },
      { label: "Governing Administration", href: "#about" },
      { label: "AICTE Approval & BPUT Affiliation", href: "#about" },
      { label: "Mandatory Disclosures", href: "#footer" },
      { label: "Anti-Ragging Policy", href: "#footer" },
    ],
  },
  {
    title: "Academics & Programs",
    links: [
      { label: "MBA Full-Time (2 Years)", href: "#programs" },
      { label: "Finance & Banking Track", href: "#programs" },
      { label: "Marketing Strategy Track", href: "#programs" },
      { label: "Human Resource Management", href: "#programs" },
      { label: "Systems & Information Tech", href: "#programs" },
      { label: "BPUT Curriculum & Syllabus", href: "#programs" },
    ],
  },
  {
    title: "Admissions & Campus",
    links: [
      { label: "OJEE Counseling (Code: BIM)", href: "#admissions" },
      { label: "Placement Cell & Recruiters", href: "#placements" },
      { label: "IT & Computer Labs", href: "#campus" },
      { label: "Hostels & City Transport", href: "#campus" },
      { label: "Scholarships & Education Loan", href: "#admissions" },
      { label: "Latest News & Workshops", href: "#news" },
    ],
  },
];

export interface SemesterStage {
  id: string;
  semester: string;
  title: string;
  theme: string;
  summary: string;
  coreSubjects: string[];
  practicalOutputs: string[];
  milestone: string;
}

export const SEMESTER_ROADMAP: SemesterStage[] = [
  {
    id: "sem-1",
    semester: "Semester 01",
    title: "Management & Quantitative Foundation",
    theme: "Build Business Literacy",
    summary:
      "Establish core fluency in managerial economics, financial accounting, organizational behavior, quantitative methods, and IT fundamentals.",
    coreSubjects: [
      "Management Principles & Organizational Behavior",
      "Managerial Economics & Quantitative Methods",
      "Financial Accounting for Managers",
      "IT & Computer Systems Lab Foundations",
    ],
    practicalOutputs: [
      "Spreadsheet Modeling & Business Statistics Lab",
      "Case Study Presentations & Executive Communication",
      "Head, Heart & Hand Induction Immersion",
    ],
    milestone: "Analytical & Case-Method Readiness",
  },
  {
    id: "sem-2",
    semester: "Semester 02",
    title: "Functional Core & Applied Analytics",
    theme: "Master Core Functions",
    summary:
      "Transition into corporate finance, marketing strategy, human resource systems, operations management, and business research methodology.",
    coreSubjects: [
      "Corporate Finance & Financial Management",
      "Marketing Management & Consumer Insights",
      "Human Resource Management & Operations",
      "Business Research & MIS Analytics",
    ],
    practicalOutputs: [
      "Live Market Survey & Research Design Project",
      "Pre-Placement Aptitude & GD Simulation Drills",
      "Summer Internship Preparation Bootcamps",
    ],
    milestone: "Summer Internship Placement Readiness",
  },
  {
    id: "sem-3",
    semester: "Semester 03",
    title: "Summer Internship & Specialization Depth",
    theme: "Industry Immersion",
    summary:
      "Execute a real corporate Summer Internship Project (SIP) followed by deep specialization electives across Finance, Marketing, HR, or Systems.",
    coreSubjects: [
      "Major & Minor Electives (Finance / Mktg / HR / IT)",
      "Strategic Management & Corporate Governance",
      "Enterprise Systems, FinTech & Digital Strategy",
      "Summer Internship Viva & Industry Report",
    ],
    practicalOutputs: [
      "6–8 Week Corporate Summer Internship Project",
      "Sector-Specific Portfolio & Resume Architecture",
      "Mock Panel Interviews with Alumni & Industry Mentors",
    ],
    milestone: "Corporate Portfolio & Placement Drives",
  },
  {
    id: "sem-4",
    semester: "Semester 04",
    title: "Capstone Strategy, Ethics & Final Placement",
    theme: "Lead With Integrity",
    summary:
      "Synthesize cross-functional decision making through a final dissertation, business ethics seminar, and campus recruitment drives.",
    coreSubjects: [
      "Business Ethics, Values & Corporate Sustainability",
      "Advanced Specialization Electives & Entrepreneurship",
      "Final MBA Dissertation & Viva Voce",
      "Executive Finishing & Placement Acceleration",
    ],
    practicalOutputs: [
      "Comprehensive Industry Capstone Dissertation",
      "Final BFSI / IT / FMCG Campus Recruitment Interviews",
      "Alumni Network Onboarding & Career Launch",
    ],
    milestone: "BPUT MBA Degree & Corporate Launch",
  },
];

export const MENTORSHIP_PILLARS = [
  {
    role: "Core Academic Faculty",
    tag: "BPUT Scholars",
    highlight: "Structured Theory & Case Rigor",
    description:
      "Experienced management and IT faculty mentoring students through BPUT coursework, quantitative research, and personalized academic guidance.",
    points: [
      "Dedicated faculty advisors per cohort",
      "Interactive seminar & case-study pedagogy",
    ],
  },
  {
    role: "Industry & Alumni Mentors",
    tag: "Corporate Practitioners",
    highlight: "BFSI, IT & Enterprise Insights",
    description:
      "Working managers and BIMIT alumni from banking, IT consulting, and FMCG guide students on real workplace expectations and career pivots.",
    points: [
      "Live domain workshops & guest talks",
      "Summer internship project feedback",
    ],
  },
  {
    role: "Placement & Soft-Skills Coaches",
    tag: "Career Acceleration",
    highlight: "1:1 Interview & GD Readiness",
    description:
      "Dedicated Placement Cell mentors running mock panel interviews, aptitude drills, resume reviews, and executive communication polishing.",
    points: [
      "Multi-round mock GD/PI evaluations",
      "Continuous aptitude & communication labs",
    ],
  },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Entrance Score",
    subtitle: "OJEE / MAT / CAT / XAT",
    detail:
      "Qualify via Odisha Joint Entrance Examination (OJEE) or national management aptitude tests with a recognized Bachelor's degree (min. 50% aggregate, 45% for reserved categories).",
  },
  {
    step: "02",
    title: "OJEE Choice Locking",
    subtitle: "Select JEE Code: BIM",
    detail:
      "Choose BIMIT Bhubaneswar (OJEE Code: BIM) during state counseling or connect directly with our Mancheswar Admissions Desk for guidance.",
  },
  {
    step: "03",
    title: "Counseling & Verification",
    subtitle: "Documents & Loan Support",
    detail:
      "Complete academic document verification, explore hostel/shuttle options, and receive assistance for scholarships and education loans.",
  },
  {
    step: "04",
    title: "Induction & Onboarding",
    subtitle: "Start Your 2-Yr MBA",
    detail:
      "Join the Orientation & Foundation Bridge program covering accounting basics, IT lab access, and BIMIT's Head, Heart & Hand ethos.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is BIMIT's OJEE Choice Code and affiliation?",
    a: "BIMIT's OJEE choice code is BIM. The 2-year full-time MBA program is approved by AICTE (New Delhi) and affiliated to Biju Patnaik University of Technology (BPUT), Odisha.",
  },
  {
    q: "Which MBA specializations are offered at BIMIT?",
    a: "Students can specialize across Finance & Banking, Marketing Management, Human Resource Management (HR), and Systems & Information Technology, supported by practical computer and analytics labs.",
  },
  {
    q: "How does BIMIT support placements and corporate internships?",
    a: "The dedicated Placement Cell conducts continuous aptitude drills, mock Group Discussions & Personal Interviews, resume mentoring, summer internship guidance, and campus drives across BFSI, IT, Telecom, and FMCG recruiters.",
  },
  {
    q: "Are hostel and city transport facilities available?",
    a: "Yes. BIMIT provides separate boys' and girls' hostel accommodations (AC and Non-AC options with dining) as well as shuttle bus transport connecting major Bhubaneswar city nodes, railway stations, and the campus.",
  },
  {
    q: "Where is the BIMIT campus located and how can I contact admissions?",
    a: "The campus is located at Prasnagarbha, Plot No. S-3/68, 69 & 83, Sector-A, Zone-B, Mancheswar Industrial Estate, Bhubaneswar – 751010, Odisha. You can call the Admissions Helpline at 0674-2582001.",
  },
];
