export const initialProfile = {
  name: 'ROHIT VAGHELA',
  fullName: 'Rohit Vaghela',
  monogram: 'RV',
  role: 'Full-Stack Engineer',
  headlineLine1: 'BUILDING SCALABLE',
  headlineLine2: 'WEB SYSTEMS',
  subheadline:
    'Full-Stack Engineer focused on clean frontend interfaces, reliable Node.js & Express APIs, and solid database-driven applications.',
  bio: 'I am Rohit Vaghela, a Full-Stack Engineer from Bhavnagar, Gujarat pursuing ICT engineering at Government Engineering College, Bhavnagar. I have completed a 1-month hands-on internship at TatvaSoft in .NET, Angular, and PostgreSQL, and I build responsive web interfaces with HTML, CSS & JavaScript, scalable REST APIs with Node.js & Express.js, and dependable database solutions with MongoDB & MySQL — backed by strong foundations in Java and OOPs.',
  education: 'Government Engineering College, Bhavnagar (ICT)',
  experience: [
    {
      role: '.NET, Angular & PostgreSQL Internship',
      org: 'TatvaSoft',
      period: '1 Month · Completed',
      detail: 'Completed a 1-month hands-on internship at TatvaSoft working with .NET, Angular, and PostgreSQL for building modern web applications.'
    }
  ],
  location: 'Bhavnagar, Gujarat, India',
  availability: 'Open to Full-Stack Roles & Internships',
  email: 'rohitvaghela282006s@gmail.com',
  github: 'https://github.com/rohit3290',
  linkedin: 'https://www.linkedin.com/in/rohit-vaghela-cte-gecbvn-ict-bbab37285/',
  twitter: '',
  resumeUrl: '#contact',
  stats: [
    { label: 'Core Skills', value: '10' },
    { label: 'Featured Projects', value: '2' },
    { label: 'Experience', value: 'TatvaSoft' },
    { label: 'College', value: 'GEC BVN' }
  ]
};

export const initialProjects = [
  {
    title: 'Wishlink',
    tagline: 'Full-stack link & wishlist curation web application',
    description:
      'A clean, user-friendly full-stack web application designed to organize, manage, and share curated links and wishlist collections. Built with responsive frontend design, structured Node.js & Express.js REST APIs, and persistent database storage.',
    category: 'Full-Stack',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: '',
    repoUrl: 'https://github.com/rohit3290/wishlink',
    accentColor: '#15803d',
    artVariant: 'orbital',
    metrics: 'Full-Stack App',
    highlights: [
      'Clean responsive interface built with HTML, CSS & JavaScript',
      'RESTful backend architecture powered by Node.js & Express.js',
      'Persistent database storage for collections and items'
    ],
    featured: true,
    year: '2026',
    sortOrder: 1
  },
  {
    title: 'Personal Portfolio Website',
    tagline: 'Full-stack interactive nature-themed portfolio with Admin CMS & live API',
    description:
      'A modern recruiter-ready personal portfolio featuring a bright sunlit green nature theme, interactive 3D Skill Orbit, live Full-Stack Architecture health monitor, database-backed contact inbox, and a JWT-protected Admin CMS to manage profile, skills, and projects.',
    category: 'Full-Stack',
    techStack: ['React', 'JavaScript', 'Three.js', 'Node.js', 'Express.js', 'MongoDB', 'SQLite'],
    liveUrl: '',
    repoUrl: 'https://github.com/rohit3290/Portfolio',
    accentColor: '#0f766e',
    artVariant: 'nodes',
    metrics: 'Live API + CMS',
    highlights: [
      'Dynamic Express.js REST API supporting MongoDB (Mongoose) & SQLite',
      'Protected Admin CMS for live project, skill, and profile management',
      'Interactive 3D Skill Orbit with real-time theme switching'
    ],
    featured: true,
    year: '2026',
    sortOrder: 2
  }
];

export const initialSkills = [
  { name: 'HTML', category: 'Frontend', level: 92, color: '#e34f26', sortOrder: 1 },
  { name: 'CSS', category: 'Frontend', level: 88, color: '#1572b6', sortOrder: 2 },
  { name: 'JavaScript', category: 'Frontend', level: 86, color: '#eab308', sortOrder: 3 },
  { name: 'Node.js', category: 'Backend', level: 85, color: '#15803d', sortOrder: 4 },
  { name: 'Express.js', category: 'Backend', level: 84, color: '#0f766e', sortOrder: 5 },
  { name: 'MongoDB', category: 'Database', level: 82, color: '#16a34a', sortOrder: 6 },
  { name: 'MySQL', category: 'Database', level: 80, color: '#0284c7', sortOrder: 7 },
  { name: 'Java', category: 'Core CS', level: 82, color: '#d97706', sortOrder: 8 },
  { name: 'OOPs', category: 'Core CS', level: 86, color: '#047857', sortOrder: 9 },
  { name: 'Git', category: 'Tools', level: 84, color: '#ea580c', sortOrder: 10 }
];
