const projects = [
  {
    id: "personal-portfolio",
    title: 'Personal Portfolio',
    slug: 'personal-portfolio',
    summary: 'A modern, responsive full-stack developer portfolio.',
    description: 'A personal portfolio showcasing my projects, technical skills, education, and web development experience.',
    category: 'Web Development',
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'MySQL'],
    image: '/images/Portfolio.png',
    githubUrl: 'https://github.com/tsegazeab86/your-portfolio',
    liveUrl: 'https://evangadi-front.vercel.app/login',
    featured: true,
    order: 1,
  },
  {
    id: "aeropulse-weather",
    slug: "aeropulse-weather",
    title: "AeroPulse Weather Dashboard",
    summary: "A real-time global weather analytics dashboard featuring automatic geolocation detection, interactive Leaflet maps, 5-day climate forecasts, and dynamic Glassmorphism UI.",
    description: "Real-time global weather dashboard with geolocation detection and interactive maps.",
    category: "Web App",
    image: "/assets/images/weather.jpg",
    techStack: ["JavaScript", "Bootstrap 5", "WeatherAPI", "Leaflet.js"],
    githubUrl: "https://github.com/tsegazeab86/weather-app",
    liveUrl: "https://weatherapp-xi-sand.vercel.app/",
    featured: true,
    order: 2,
  },
  {
    id: "evangadi-forum",
    slug: "evangadi-forum",
    title: "Evangadi Forum",
    summary: "A full-stack interactive Q&A platform for students to ask questions, share knowledge, and collaborate with secure user authentication and discussion threads.",
    description: "Full-stack discussion platform built with MERN & MySQL stack.",
    category: "Web Development",
    image: "/assets/images/evangadi-forum-preview.png",
    techStack: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS", "JWT"],
    githubUrl: "https://github.com/tsegazeab86/Evangadi-forum",
    liveUrl: "https://evangadi-front.vercel.app/",
    featured: true,
    order: 3,
  },
  {
    id: "amazon-clone",
    title: 'Amazon E-Commerce Clone',
    slug: 'amazon-clone',
    summary: 'A full-stack e-commerce web application replicating Amazon.',
    description: 'An Amazon clone featuring product browsing, shopping cart, user authentication via Firebase, Stripe payment processing, and order logging.',
    category: 'Web Development',
    techStack: ['React', 'Vite', 'Firebase', 'Node.js', 'Express', 'Stripe'],
    image: '/images/amazon1.png',
    githubUrl: 'https://github.com/tsegazeab86/amazon-clone',
    liveUrl: 'https://clone-c4104.web.app/',
    featured: true,
    order: 6,
  },
  
  {
    id: "netflix-clone",
    slug: "netflix-clone",
    title: "Netflix Clone",
    summary: "A Netflix streaming web application utilizing React, TMDB REST API for movie trailer fetching, and custom video streaming components.",
    description: "Movie streaming platform clone built with React and TMDB API.",
    category: "Web Development",
    image: "/images/netflix-clone-preview.png",
    techStack: ["React", "TMDB API", "Material UI", "CSS3"],
    githubUrl: "https://github.com/tsegazeab86/Netflix-clone",
    liveUrl: "https://netflix-clone-seven-mocha-66.vercel.app/",
    featured: true,
    order: 7,
  }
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
