
const projects = [
  {
    title: 'Personal Portfolio',
    slug: 'personal-portfolio',
    summary: 'A modern, responsive full-stack developer portfolio.',
    description:
      'A personal portfolio showcasing my projects, technical skills, education, and web development experience.',
    category: 'Web Development',
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'MySQL'],
    image: '/images/Portfolio.png',
    githubUrl: 'https://github.com/tsegazeab86/your-portfolio',
    liveUrl: 'https://evangadi-front.vercel.app/login',
    featured: true,
    order: 1,
  },
  {
    title: 'AI Study Assistant',
    slug: 'ai-study-assistant',
    summary: 'A web application that helps students organize their studies.',
    description:
      'A student-focused application with authentication and study assistance features.',
    category: 'Web Development',
    techStack: ['React', 'Node.js', 'Express', 'MySQL'],
    image: '/images/chat-app.png',
    githubUrl: 'https://github.com/tsegazeab86/ai-study-assistant',
    liveUrl: 'https://ai-study-assistant.vercel.app/',
    featured: true,
    order: 2,
  },
  {
    title: 'Inventory Management System',
    slug: 'inventory-management-system',
    summary: 'A system for managing products and inventory.',
    description:
      'An inventory application with product management, categories, and user roles.',
    category: 'Web Development',
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    image: '/images/Portfolio.png',
    githubUrl: 'https://github.com/tsegazeab86/inventory-system',
    liveUrl: 'https://inventory-system.vercel.app/',
    featured: true,
    order: 3,
  },
  {
    title: 'Calculator App',
    slug: 'calculator-app',
    summary: 'A simple calculator with a clean user interface.',
    description:
      'A responsive calculator built to practice JavaScript logic and UI development.',
    category: 'Web Development',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/calculator.png',
    githubUrl: 'https://github.com/tsegazeab86/calculator',
    liveUrl: 'https://netflix-clone-seven-mocha-66.vercel.app/',
    featured: false,
    order: 4,
  },
  {
    title: 'Music Player',
    slug: 'music-player',
    summary: 'A browser-based music player.',
    description:
      'A music player interface with playback controls and a responsive layout.',
    category: 'Web Development',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/music-player.png',
    githubUrl: 'https://github.com/tsegazeab86/music-player',
    liveUrl: '',
    featured: false,
    order: 5,
  },
];

const skills = [
  { name: 'HTML5', category: 'Frontend', level: 90, order: 1 },
  { name: 'CSS3', category: 'Frontend', level: 85, order: 2 },
  { name: 'JavaScript', category: 'Frontend', level: 65, order: 3 },
  { name: 'React', category: 'Frontend', level: 60, order: 4 },

  { name: 'Node.js', category: 'Backend', level: 45, order: 1 },
  { name: 'Express.js', category: 'Backend', level: 65, order: 2 },
  { name: 'PHP', category: 'Backend', level: 70, order: 3 },
  { name: 'REST APIs', category: 'Backend', level: 50, order: 4 },

  { name: 'MySQL', category: 'Database', level: 65, order: 1 },
  { name: 'MongoDB', category: 'Database', level: 55, order: 2 },

  { name: 'Git', category: 'Tools', level: 70, order: 1 },
  { name: 'GitHub', category: 'Tools', level: 75, order: 2 },
  { name: 'VS Code', category: 'Tools', level: 85, order: 3 },
];

const experience = [
  {
    role: 'Full-Stack Web Developer in Training',
    organization: 'Personal Projects',
    type: 'Project-based learning',
    location: 'Injibara, Ethiopia',
    startDate: '2025-01-01',
    endDate: null,
    current: true,
    description:
      'Building practical web applications while learning frontend and backend development.',
    highlights: [
      'Develop responsive interfaces using HTML, CSS, JavaScript, and React.',
      'Build backend APIs using Node.js and Express.',
      'Practice database design and CRUD operations using MySQL.',
      'Use Git and GitHub to manage project code.',
    ],
    order: 1,
  },
];

const education = [
  {
    institution: 'Injibara University',
    credential: "Bachelor's Degree (in progress)",
    field: 'Computer Science',
    location: 'Injibara, Ethiopia',
    startDate: '2023-10-01',
    endDate: null,
    current: true,
    description:
      'Studying computer science with an interest in software engineering and full-stack web development.',
    achievements: [
      'Learning software development and database systems.',
      'Building practical programming projects.',
    ],
    order: 1,
  },
];

module.exports = {
  projects,
  skills,
  experience,
  education,
};
