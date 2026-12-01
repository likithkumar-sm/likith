export const PROFILE = {
  brand: 'LK',
  name: 'Likith Kumar S M',
  firstName: 'Likith Kumar',
  lastName: 'S M',
  title: 'Computer Science Engineering Student',
  tagline: 'Building the Future with Code, AI & Innovation',
  institutionShort: 'PESITM · VTU · Shivamogga',
  availability: 'Available for Internships',
  openStatus: 'Open to Internships',
  email: 'likithakumar600@gmail.com',
  githubUrl: 'https://github.com/likithkumar-sm',
  githubLabel: 'github.com/likithkumar-sm',
  linkedinUrl: 'https://linkedin.com/in/likithkumarsm',
  linkedinLabel: 'linkedin.com/in/likithkumarsm',
  profileImage: '/assets/likith-profile.jpg',
  resumeDriveId: '1kdMx2fcQhvRf3Yq3aqtmbd8DvMqA_lKa',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1kdMx2fcQhvRf3Yq3aqtmbd8DvMqA_lKa',
  resumePreviewUrl:
    'https://drive.google.com/file/d/1kdMx2fcQhvRf3Yq3aqtmbd8DvMqA_lKa/preview',
  resumeViewUrl:
    'https://drive.google.com/file/d/1kdMx2fcQhvRf3Yq3aqtmbd8DvMqA_lKa/view',
  typingRoles: [
    'Computer Science Engineering Student',
    'AI & Emerging Tech Explorer',
    'Full-Stack Web Developer',
    'Smart India Hackathon 2026 Builder',
  ],
  aboutBio:
    "Motivated Computer Science Engineering student at PESITM, Shivamogga, passionate about software development, artificial intelligence, and emerging technologies. I have foundational knowledge of C, Python, and Java, and I'm eager to strengthen practical skills through projects, collaboration, and internship opportunities.",
  aboutHighlights: [
    'B.E. CSE at PESITM, Shivamogga (VTU)',
    'Passionate about AI, software development & emerging tech',
    'Smart India Hackathon 2026 participant',
    'Shivamogga, Karnataka, India',
  ],
  stats: [
    { value: '7.6', label: 'CGPA' },
    { value: '2029', label: 'Graduation' },
    { value: '1+', label: 'Projects' },
    { value: '2', label: 'Certifications' },
  ],
};

export interface SkillGroup {
  title: string;
  items: { name: string; level: number }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'C', level: 75 },
      { name: 'Python', level: 70 },
      { name: 'Java', level: 65 },
    ],
  },
  {
    title: 'Currently Learning',
    items: [
      { name: 'Data Structures & Algorithms', level: 60 },
      { name: 'Web Development', level: 55 },
      { name: 'Artificial Intelligence', level: 50 },
    ],
  },
];

export const TECH_STACK = [
  'C',
  'Python',
  'Java',
  'AI / ML',
  'DSA',
  'Git',
  'Linux',
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'hackathon' | 'web';
  categories: ('hackathon' | 'web')[];
  categoryLabel: string;
  description: string;
  spotlightDescription: string;
  tags: string[];
  stack: string[];
  image: string;
  repoStatus: string;
  repoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sih-tourism-portal',
    title: 'Smart Local Business Tourism Portal',
    subtitle: 'Smart India Hackathon 2026',
    category: 'hackathon',
    categories: ['hackathon', 'web'],
    categoryLabel: 'Hackathon',
    description:
      'A web portal connecting local businesses with tourists — enabling discovery of authentic experiences, hidden gems, and small businesses in a city or region.',
    spotlightDescription:
      'Developed for Smart India Hackathon 2026, this portal bridges the gap between tourists and local small businesses. It provides a discovery platform for authentic local experiences and supports regional commerce.',
    tags: ['SIH 2026', 'Web Dev', 'Tourism', 'Local Business'],
    stack: ['Web Development', 'Tourism Tech', 'SIH 2026'],
    image: '/src/assets/images/tourism_portal_showcase_1796122514662.jpg',
    repoStatus: 'GitHub (Coming Soon)',
  },
];

export const HACKATHONS = [
  {
    id: 'sih-2026',
    name: 'Smart India Hackathon 2026',
    year: '2026',
    status: 'Participated',
    problemStatement:
      'Develop a platform to connect tourists with local small businesses, promoting authentic regional experiences and boosting local commerce.',
    contribution:
      'Contributed to ideation, project design, and development of the Smart Local Business Tourism Portal.',
    solution:
      'Built a web portal enabling tourists to discover local businesses, authentic experiences, and hidden gems in any city or region.',
    outcome: 'Successfully participated. Results pending verification.',
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2025 — Year 1',
    title: 'Started B.E. CSE at PESITM',
    description:
      'Began Computer Science Engineering at PESITM, Shivamogga under VTU. Started learning C programming fundamentals.',
  },
  {
    year: '2025',
    title: 'Expanded to Python & Java',
    description:
      'Learned Python and Java, strengthening foundational coding skills and understanding of OOP concepts.',
  },
  {
    year: '2025',
    title: 'AI Certifications',
    description:
      'Completed Introduction to AI and B10X – AI Power Tools certifications, exploring the foundations of AI.',
  },
  {
    year: '2026',
    title: 'Smart India Hackathon 2026',
    description:
      'Participated in SIH 2026. Built the Smart Local Business Tourism Portal — first real-world project experience.',
  },
  {
    year: '2029 (Expected)',
    title: 'Graduation & Career',
    description:
      'Expected to graduate with B.E. CSE from VTU. Goal: software engineering roles in AI and full-stack development.',
  },
];

export const EXPLORING_ITEMS = [
  {
    name: 'Data Structures & Algorithms',
    status: 'Active · Intermediate',
    progress: 60,
    note: 'Practising arrays, linked lists, sorting, and basic graph algorithms.',
  },
  {
    name: 'Web Development',
    status: 'Active · Beginner–Intermediate',
    progress: 55,
    note: 'Learning HTML, CSS, JavaScript and exploring modern front-end patterns.',
  },
  {
    name: 'Artificial Intelligence',
    status: 'Active · Foundational',
    progress: 50,
    note: 'Exploring ML concepts, neural networks, and practical AI tools.',
  },
  {
    name: 'Python for Data Science',
    status: 'Planned · Upcoming',
    progress: 20,
    note: 'Planning to explore NumPy, Pandas, and data visualisation libraries.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
  category: 'cert' | 'hackathon';
  categoryLabel: string;
  description: string;
  meta: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'intro-ai',
    title: 'Introduction to AI',
    date: '2025',
    category: 'cert',
    categoryLabel: 'Certification',
    description:
      'Foundational certification covering AI, ML basics, and neural networks.',
    meta: 'Certification · 2025',
    image: '/src/assets/images/cert_ai_sculpture_1796122515886.jpg',
  },
  {
    id: 'b10x-ai',
    title: 'B10X – AI Power Tools',
    date: '2025',
    category: 'cert',
    categoryLabel: 'Certification',
    description:
      'Practical certification on AI-powered productivity tools for developers.',
    meta: 'Certification · 2025',
    image: '/src/assets/images/cert_ai_sculpture_1796122515886.jpg',
  },
  {
    id: 'sih-2026-gallery',
    title: 'Smart India Hackathon 2026',
    date: '2026',
    category: 'hackathon',
    categoryLabel: 'Hackathon',
    description:
      'Participated in SIH 2026 — built the Smart Local Business Tourism Portal.',
    meta: 'National Hackathon · 2026',
    image: '/src/assets/images/hackathon_trophy_3d_1796122516021.jpg',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Introduction to Artificial Intelligence',
    status: 'Certified',
    issuer: 'AI Foundations Program',
    date: '2025',
    description:
      'Foundational course covering core AI concepts including machine learning basics, neural networks, and AI applications.',
  },
  {
    title: 'B10X – AI Power Tools in 10 Minutes',
    status: 'Certified',
    issuer: 'B10X Workshop',
    date: '2025',
    description:
      'Practical certification focused on leveraging modern AI-powered productivity tools to accelerate development workflows.',
  },
];

export const EDUCATION = {
  badge: 'BE',
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Engineering',
  status: 'Pursuing',
  details: [
    {
      label: 'Institution',
      value: 'PES Institute of Technology and Management (PESITM)',
    },
    {
      label: 'University',
      value: 'Visvesvaraya Technological University (VTU)',
    },
    { label: 'Location', value: 'Shivamogga, Karnataka' },
    { label: 'Duration', value: '2025 – 2029' },
    { label: 'Expected Graduation', value: '2029' },
    { label: 'CGPA', value: '7.6' },
  ],
};

export interface TerminalLine {
  tone: 'gold' | 'blue' | 'emerald' | 'muted' | 'error';
  text: string;
}

export const TERMINAL_COMMANDS: Record<string, TerminalLine[]> = {
  help: [
    { tone: 'gold', text: 'Available commands:' },
    {
      tone: 'blue',
      text: '  about · skills · projects · hackathons · contact · education · clear',
    },
  ],
  about: [
    { tone: 'gold', text: '── Likith Kumar S M ──' },
    { tone: 'muted', text: 'B.E. CSE @ PESITM, Shivamogga (VTU)' },
    { tone: 'muted', text: 'Skills: C, Python, Java | CGPA: 7.6' },
    { tone: 'emerald', text: 'Available for internships' },
  ],
  skills: [
    { tone: 'gold', text: '── Skills ──' },
    { tone: 'gold', text: 'C          ████████████░  75%' },
    { tone: 'gold', text: 'Python     ███████████░░  70%' },
    { tone: 'gold', text: 'Java       ██████████░░░  65%' },
    { tone: 'blue', text: 'DSA        █████████░░░░  60%' },
    { tone: 'blue', text: 'Web Dev    ████████░░░░░  55%' },
    { tone: 'blue', text: 'AI/ML      ███████░░░░░░  50%' },
  ],
  projects: [
    { tone: 'gold', text: '── Projects ──' },
    { tone: 'muted', text: '[1] Smart Local Business Tourism Portal' },
    { tone: 'blue', text: '    SIH 2026 | Web Dev | Status: Participated' },
  ],
  hackathons: [
    { tone: 'gold', text: '── Hackathons ──' },
    { tone: 'gold', text: '[2026] Smart India Hackathon (SIH)' },
    {
      tone: 'muted',
      text: '       Project: Smart Local Business Tourism Portal',
    },
    { tone: 'emerald', text: '       Status: Participated ✓' },
  ],
  contact: [
    { tone: 'gold', text: '── Contact ──' },
    { tone: 'blue', text: 'Email: likithakumar600@gmail.com' },
    { tone: 'blue', text: 'GitHub: github.com/likithkumar-sm' },
    { tone: 'blue', text: 'LinkedIn: linkedin.com/in/likithkumarsm' },
  ],
  education: [
    { tone: 'gold', text: '── Education ──' },
    { tone: 'muted', text: 'B.E. CSE | PESITM | VTU' },
    { tone: 'gold', text: 'CGPA: 7.6 | Graduation: 2029' },
  ],
};
