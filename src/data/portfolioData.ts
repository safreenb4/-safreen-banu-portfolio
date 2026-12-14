export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'certificates'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
}

export interface AboutPillar {
  id: string;
  index: string;
  label: string;
  metric: string;
  headline: string;
  summary: string;
  points: string[];
}

export interface SkillPanelCategory {
  id: string;
  index: string;
  title: string;
  icon: 'server' | 'code' | 'database' | 'brain' | 'layers' | 'wrench';
  hoverPreview: string;
  items: {
    name: string;
    note: string;
  }[];
  expandedInsight: string;
  accentTone: string;
}

export interface ExperienceChapter {
  id: string;
  index: string;
  title: string;
  brief: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationRecord {
  id: string;
  period: string;
  degree: string;
  field?: string;
  institution: string;
  location: string;
  scoreLabel: string;
  scoreValue: string;
  note: string;
}

export interface CertificationRecord {
  id: string;
  index: string;
  icon: 'code' | 'cloud' | 'brain';
  title: string;
  issuer: string;
  domain: string;
  summary: string;
  focusAreas: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  tagline: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'projects', label: 'Projects', index: '05' },
  { id: 'certificates', label: 'Certificates', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

export const PROFILE = {
  name: 'Safreen Banu S',
  displayName: 'SAFREEN BANU S',
  role: 'Backend Engineer',
  microTagline: 'Python · FastAPI · Applied AI',
  location: 'Thanjavur, India',
  email: 'safreenb4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/safreensahabudeen',
  github: 'https://github.com/safreenb4',
  resumePath: '/assets/aistudio/Safreen_Banu_Backend_Engineer_Resume_402cc536.pdf',
  resumeFileName: 'Safreen_Banu_S_Backend_Engineer_Resume.pdf',
} as const;

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'backend',
    index: '01',
    label: 'Backend Systems',
    metric: 'FastAPI',
    headline: 'Structured Python REST APIs',
    summary: 'Modular endpoints, CRUD workflows, filtering, search, and pagination.',
    points: [
      'Develop and maintain clean backend application modules with Python and FastAPI.',
      'Author structured API documentation alongside methodical API testing and debugging.',
    ],
  },
  {
    id: 'security',
    index: '02',
    label: 'Data & Auth',
    metric: 'MySQL',
    headline: 'Relational Data & JWT Security',
    summary: 'SQLAlchemy persistence paired with complete authentication lifecycles.',
    points: [
      'Integrate MySQL and SQLAlchemy for reliable backend SQL and ORM operations.',
      'Engineer JWT authentication, email verification, forgot-password, and password-reset flows.',
    ],
  },
  {
    id: 'intelligence',
    index: '03',
    label: 'Applied AI/ML',
    metric: 'Vision',
    headline: 'Deep Learning & Intelligent Workflows',
    summary: 'CNN facial biometrics, OpenCV pipelines, NLP, OCR, and IDP exposure.',
    points: [
      'Built facial biometric authentication for ATMs using TensorFlow, OpenCV, and CNNs.',
      'Active interest in AI model evaluation, data analysis, and LLM-based technologies.',
    ],
  },
  {
    id: 'foundation',
    index: '04',
    label: 'CS Foundation',
    metric: '8.48',
    headline: 'B.E. Computer Science & Engineering',
    summary: 'Kings College of Engineering, Thanjavur (2020–2024).',
    points: [
      'Graduated with an 8.48 CGPA grounded in OOP and Data Structures & Algorithms.',
      'Complemented by Java Full Stack Development, AWS, and AI/ML & Backend credentials.',
    ],
  },
];

export const SKILL_PANELS: SkillPanelCategory[] = [
  {
    id: 'backend-development',
    index: '01',
    title: 'Backend Development',
    icon: 'server',
    hoverPreview: 'Modular FastAPI services, CRUD lifecycles, JWT auth & API testing.',
    items: [
      { name: 'FastAPI', note: 'Modular async-ready Python REST services' },
      { name: 'REST APIs', note: 'Structured endpoint contracts & status flows' },
      { name: 'CRUD APIs', note: 'Filtering, searching, and pagination support' },
      { name: 'JWT Authentication', note: 'Token auth, email verification & reset flows' },
      { name: 'API Integration', note: 'Connecting backend services cleanly' },
      { name: 'API Documentation & Testing', note: 'Clear specs and systematic debugging' },
    ],
    expandedInsight:
      'Built production-oriented user management and authentication APIs with structured validation, dynamic search/filtering, pagination, and thorough debugging.',
    accentTone: 'from-blue-500/80 via-blue-400/35 to-transparent',
  },
  {
    id: 'programming-languages',
    index: '02',
    title: 'Programming Languages',
    icon: 'code',
    hoverPreview: 'Python and Java engineering paired with SQL and JavaScript.',
    items: [
      { name: 'Python', note: 'Primary language for backend APIs & AI/ML' },
      { name: 'Java', note: 'Object-oriented systems & full-stack training' },
      { name: 'JavaScript', note: 'Interactive web applications & DOM logic' },
      { name: 'SQL', note: 'Relational querying and data manipulation' },
    ],
    expandedInsight:
      'Strong command of Python for backend architecture and deep learning workflows, reinforced by Java Full Stack training and structured SQL fluency.',
    accentTone: 'from-slate-300/60 via-blue-400/30 to-transparent',
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases',
    icon: 'database',
    hoverPreview: 'Relational MySQL architecture and SQLAlchemy ORM operations.',
    items: [
      { name: 'MySQL', note: 'Relational database engine for backend data' },
      { name: 'SQL', note: 'Query writing, joins, filtering & persistence' },
      { name: 'SQLAlchemy', note: 'Typed ORM models & database session control' },
    ],
    expandedInsight:
      'Work directly with SQL and SQLAlchemy to power reliable MySQL storage, relational queries, and clean backend service persistence.',
    accentTone: 'from-blue-400/70 via-slate-400/25 to-transparent',
  },
  {
    id: 'ai-machine-learning',
    index: '04',
    title: 'AI & Machine Learning',
    icon: 'brain',
    hoverPreview: 'Deep learning CNNs, computer vision, NLP, OCR, and IDP workflows.',
    items: [
      { name: 'Machine Learning', note: 'Classification & model evaluation workflows' },
      { name: 'Deep Learning', note: 'CNN biometric feature extraction' },
      { name: 'Computer Vision', note: 'Facial detection & image preprocessing' },
      { name: 'NLP', note: 'Practical exposure to language workflows' },
      { name: 'OCR & IDP', note: 'Intelligent Document Processing applications' },
    ],
    expandedInsight:
      'Applied CNN deep learning to ATM facial biometric verification while exploring NLP, OCR, Intelligent Document Processing, and AI model evaluation.',
    accentTone: 'from-blue-500/75 via-indigo-400/25 to-transparent',
  },
  {
    id: 'frameworks-libraries',
    index: '05',
    title: 'Frameworks & Libraries',
    icon: 'layers',
    hoverPreview: 'FastAPI, SQLAlchemy, TensorFlow, and OpenCV ecosystems.',
    items: [
      { name: 'FastAPI', note: 'Typed schemas & interactive API docs' },
      { name: 'SQLAlchemy', note: 'Python relational data toolkit' },
      { name: 'TensorFlow', note: 'Deep learning & CNN model training' },
      { name: 'OpenCV', note: 'Image processing & facial recognition tasks' },
    ],
    expandedInsight:
      'Combine FastAPI and SQLAlchemy for structured backend APIs alongside TensorFlow and OpenCV for computer vision and neural model evaluation.',
    accentTone: 'from-slate-200/55 via-blue-500/30 to-transparent',
  },
  {
    id: 'development-tools',
    index: '06',
    title: 'Development Tools',
    icon: 'wrench',
    hoverPreview: 'Git, GitHub, Docker, AWS, and core CS engineering practices.',
    items: [
      { name: 'Git & GitHub', note: 'Version control & collaborative workflows' },
      { name: 'Docker', note: 'Containerized runtime environments' },
      { name: 'AWS', note: 'Cloud fundamentals & AWS credential' },
      { name: 'OOP & DSA', note: 'Structured software design & debugging' },
    ],
    expandedInsight:
      'Maintain clean versioned codebases on GitHub with hands-on exposure to Docker containers, AWS cloud foundations, and methodical debugging.',
    accentTone: 'from-blue-400/60 via-slate-300/25 to-transparent',
  },
];

export const EXPERIENCE_META = {
  role: 'Backend Engineer',
  company: 'Stackly · Self-Employed',
  period: 'Feb 2026 – Present',
  location: 'Thanjavur, India',
} as const;

export const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    id: 'api-engineering',
    index: '01',
    title: 'API Architecture',
    brief: 'Python & FastAPI application modules',
    responsibilities: [
      'Develop and maintain backend APIs using Python and FastAPI for core application modules.',
      'Implemented CRUD operations alongside filtering, searching, and pagination for user management APIs.',
    ],
    technologies: ['Python', 'FastAPI', 'REST APIs', 'CRUD APIs'],
  },
  {
    id: 'auth-workflows',
    index: '02',
    title: 'Authentication & Security',
    brief: 'JWT & full account lifecycle flows',
    responsibilities: [
      'Worked on authentication and authorization workflows including JWT authentication.',
      'Implemented email verification, forgot-password, and password-reset flows.',
    ],
    technologies: ['JWT Authentication', 'Authorization', 'Email Verification'],
  },
  {
    id: 'database-integration',
    index: '03',
    title: 'Database & Integration',
    brief: 'MySQL, SQLAlchemy & API docs',
    responsibilities: [
      'Work with SQL, MySQL, and SQLAlchemy database operations and backend API integration.',
      'Maintain clear API documentation and collaborate with team members to implement requirements.',
    ],
    technologies: ['MySQL', 'SQLAlchemy', 'SQL', 'API Documentation'],
  },
  {
    id: 'debugging-ai',
    index: '04',
    title: 'Reliability & Applied AI',
    brief: 'Testing, debugging & NLP / OCR / IDP',
    responsibilities: [
      'Analyze and debug application issues through structured API testing to improve reliability.',
      'Gain practical exposure to AI/ML, NLP, OCR, and Intelligent Document Processing (IDP) applications.',
    ],
    technologies: ['API Testing', 'Debugging', 'NLP', 'OCR', 'IDP'],
  },
];

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'be-cse',
    period: '2020 – Jun 2024',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering',
    institution: 'Kings College of Engineering',
    location: 'Thanjavur',
    scoreLabel: 'CGPA',
    scoreValue: '8.48',
    note: 'Completed undergraduate engineering degree with flagship Deep Learning ATM biometric project.',
  },
  {
    id: 'hsc-2020',
    period: '2020',
    degree: 'HSC',
    institution: "Christian Girl's Higher Secondary School",
    location: 'Thanjavur',
    scoreLabel: 'Score',
    scoreValue: '65.3%',
    note: 'Higher Secondary Certificate completed in Thanjavur.',
  },
  {
    id: 'sslc-2018',
    period: '2018',
    degree: 'SSLC',
    institution: 'Gnanam Metric Higher Secondary School (Middle School)',
    location: 'Thanjavur',
    scoreLabel: 'Score',
    scoreValue: '83.8%',
    note: 'Secondary School Leaving Certificate completed in Thanjavur.',
  },
];

export const CERTIFICATION_RECORDS: CertificationRecord[] = [
  {
    id: 'java-full-stack',
    index: '01',
    icon: 'code',
    title: 'Java Full Stack Development',
    issuer: 'Technical Certification',
    domain: 'Java & Full Stack',
    summary:
      'Java programming, OOP design, backend services, relational databases, and full-stack web engineering.',
    focusAreas: ['Java & OOP', 'Backend Services', 'Relational Databases'],
  },
  {
    id: 'aws-cert',
    index: '02',
    icon: 'cloud',
    title: 'AWS Certification & Cloud Credential',
    issuer: 'Amazon Web Services',
    domain: 'Cloud Infrastructure',
    summary:
      'Core AWS services, foundational cloud architecture, security concepts, and deployment readiness.',
    focusAreas: ['AWS Core Services', 'Cloud Architecture', 'Security Foundations'],
  },
  {
    id: 'aiml-backend',
    index: '03',
    icon: 'brain',
    title: 'AI/ML & Backend Development Training',
    issuer: 'Specialized Program',
    domain: 'Backend & AI/ML',
    summary:
      'Hands-on Python backend API workflows, database integration, and applied machine learning.',
    focusAreas: ['Python & FastAPI', 'Database Integration', 'Applied Machine Learning'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'atm-face-biometric',
    title: 'ATM Face Biometric Authentication',
    category: 'Deep Learning · Computer Vision',
    date: 'Feb 2024',
    imageUrl: '/src/assets/images/atm_face_biometric_1797237683413.jpg',
    tagline: 'CNN & OpenCV facial verification workflow for ATM security.',
    description:
      'Facial biometric authentication system engineered with Deep Learning, CNN architectures, and OpenCV image processing to validate user identity and address real-world image-processing challenges.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning', 'CNN'],
    keyFeatures: [
      'Deep Learning and CNN facial biometric verification pipeline.',
      'OpenCV image preprocessing, face detection, and recognition.',
      'Structured ML authentication workflow with iterative model evaluation.',
    ],
    githubUrl: 'https://github.com/safreenb4',
  },
  {
    id: 'naan-mudhalvan-todo',
    title: 'Naan Mudhalvan To-Do List',
    category: 'Web Application',
    date: 'Academic Project',
    imageUrl: '/src/assets/images/todo_app_showcase_1797239220362.jpg',
    tagline: 'Interactive task management app built under Naan Mudhalvan.',
    description:
      'Clean task organization web application supporting creation, status tracking, filtering, and removal of daily tasks with responsive client-side state management.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    keyFeatures: [
      'Full create, complete, filter, and delete task workflow.',
      'Responsive dark-friendly interface across desktop and mobile.',
      'Instant DOM state updates with clean validation.',
    ],
    githubUrl: 'https://github.com/safreenb4',
  },
  {
    id: 'coffee-website',
    title: 'Coffee Website',
    category: 'Frontend Showcase',
    date: 'Web Project',
    imageUrl: '/src/assets/images/coffee_website_showcase_1797239220386.jpg',
    tagline: 'Responsive specialty coffee brand experience & menu UI.',
    description:
      'Visually refined responsive coffee showcase designed with clean editorial layout hierarchy, structured menu navigation, and smooth hover transitions.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    keyFeatures: [
      'Curated landing showcase and specialty menu layout.',
      'Responsive grid architecture for desktop, tablet, and mobile.',
      'Smooth section navigation and interactive hover states.',
    ],
    githubUrl: 'https://github.com/safreenb4',
  },
];
