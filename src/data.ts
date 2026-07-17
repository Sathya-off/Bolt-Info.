export const profile = {
  name: 'SATHYA R',
  greeting: "Hello, I'm",
  location: 'Theni, Tamil Nadu, India',
  phone: '+91-9043776496',
  email: 'sathya93452@gmail.com',
  linkedin: 'https://linkedin.com/in/Sathya',
  github: 'https://github.com/Sathya-off/Sathya-s-Repo',
  githubUsername: 'Sathya-off',
  leetcode: 'https://leetcode.com/',
  resumeUrl: '/Sathya_R_Resume.docx',
  roles: [
    'Electronics & Communication Engineer',
    'Java Developer',
    'Software Engineer',
    'IoT Enthusiast',
    'Problem Solver',
  ],
  summary:
    'Adaptable and detail-oriented final-year Electronics and Communication Engineering student with a strong foundation in circuit design, embedded systems, and signal processing. Proven ability to translate academic theories into functional hardware and software solutions through collaborative capstone projects. Possesses solid programming skills and an analytical mindset, eager to contribute to innovative technical teams in a fast-paced engineering environment.',
  about:
    'I am passionate about software engineering, embedded systems, artificial intelligence, and renewable energy technologies. My journey blends hardware intuition with software craftsmanship — from designing IoT prototypes on Arduino and Raspberry Pi to writing clean, object-oriented Java. I enjoy turning complex problems into elegant, reliable solutions and continuously expanding my skill set across the full stack of engineering.',
  degree: 'B.E. Electronics and Communication Engineering',
  college: 'VSB Engineering College, Karur',
  graduation: 'June 2027',
  cgpa: '8.0 / 10',
};

export const education = [
  {
    id: 'edu1',
    title: 'B.E Electronics and Communication Engineering',
    org: 'VSB Engineering College',
    period: 'Expected Graduation: June 2027',
    detail: 'CGPA: 8.0/10',
  },
  {
    id: 'edu2',
    title: 'Higher Secondary School',
    org: 'Shri Renuga Vidhyalaya Matric Hr. Sec. School',
    period: 'Completed: 2023',
    detail: 'Percentage: 86%',
  },
];

export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: 'Code2',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'SQL', level: 75 },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'Globe',
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'Vanilla JavaScript', level: 80 },
    ],
  },
  {
    id: 'cs',
    title: 'Computer Science',
    icon: 'BrainCircuit',
    skills: [{ name: 'Object-Oriented Programming', level: 85 }],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    icon: 'BarChart3',
    skills: [
      { name: 'Microsoft Excel', level: 80 },
      { name: 'PowerPoint', level: 85 },
      { name: 'SQL Queries', level: 75 },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & IoT',
    icon: 'Cpu',
    skills: [
      { name: 'Arduino', level: 85 },
      { name: 'Raspberry Pi', level: 80 },
      { name: 'Sensors', level: 82 },
      { name: 'Thermoelectric Generator Modules', level: 78 },
      { name: 'Electronic Circuit Integration', level: 84 },
    ],
  },
];

export type ProjectCategory = 'All' | 'Web' | 'Hardware' | 'AI';

export const projects: {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  duration: string;
  award?: string;
  tech: string[];
  highlights: string[];
}[] = [
  {
    id: 'p1',
    title: 'Smart Classroom AI Timetable Scheduler',
    category: 'Web',
    duration: 'Feb 2025 – Mar 2025',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Developed an AI-based academic timetable scheduling application.',
      'Implemented conflict detection and automatic scheduling.',
      'Optimized classroom allocation and faculty availability.',
      'Built responsive UI for generating and exporting timetables.',
    ],
  },
  {
    id: 'p2',
    title: 'Sustainable Energy Generation Using TEG',
    category: 'Hardware',
    duration: 'Mar 2025 – Apr 2026',
    award: 'Best Final Year Project 2025',
    tech: ['Thermoelectric Generator', 'Resistors', 'Capacitors', 'Voltage Regulators'],
    highlights: [
      'Built a waste heat energy harvesting system using Thermoelectric Generator modules.',
      'Designed and tested prototype circuits using resistors, capacitors, and voltage regulators.',
      'Demonstrated renewable electricity generation from waste heat.',
    ],
  },
];

export const experience = {
  role: 'Technical Participant',
  org: 'LIRO 2025 Competition — Dataview Analytics',
  type: 'Remote',
  responsibilities: [
    'Worked in a collaborative engineering environment.',
    'Solved real-world engineering challenges.',
    'Used Arduino, Raspberry Pi, and Sensors.',
    'Improved analytical and problem-solving skills.',
  ],
};

export const certifications = [
  {
    id: 'c1',
    title: 'Infosys SpringBoard Virtual Internship',
    sub: 'Artificial Intelligence & Java',
  },
  {
    id: 'c2',
    title: 'Cisco Networking Academy',
    sub: 'Data Science Certification',
  },
  {
    id: 'c3',
    title: 'Best Final Year Project Award 2025',
    sub: 'Sustainable Energy Generation Using TEG',
  },
];

export const achievements = [
  'Best Final Year Project Award',
  'Cisco Certified',
  'Infosys SpringBoard Virtual Internship Completed',
];

export const floatingTech = [
  { name: 'Java', icon: 'Coffee' },
  { name: 'HTML', icon: 'Code' },
  { name: 'CSS', icon: 'Palette' },
  { name: 'JavaScript', icon: 'Braces' },
  { name: 'SQL', icon: 'Database' },
  { name: 'Arduino', icon: 'Cpu' },
  { name: 'Raspberry Pi', icon: 'CircuitBoard' },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'stats', label: 'Stats' },
  { id: 'contact', label: 'Contact' },
];
