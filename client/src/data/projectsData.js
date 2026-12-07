
export const projects = [
  {
    slug: 'inventory-management-system',
    title: 'Inventory Management System',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    image:
      'https://cdn.dribbble.com/userupload/47202414/file/231737a721ee916b1b3f39dfbe870fcf.png?resize=1600x1200',
    summary:
      'A centralized inventory platform for managing products, stock levels, suppliers and business activity.',
    description:
      'An inventory management application focused on making stock operations, product tracking and business data easier to manage.',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    features: [
      'Product and category management',
      'Stock quantity tracking',
      'Supplier management',
      'Inventory activity tracking',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'ecommerce-web-application',
    title: 'E-commerce Web Application',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    image:
      'https://storage.googleapis.com/blink-451505.firebasestorage.app/screenshots/ecommerce-store-llgx1ffp.sites.blink.new-1758917706865.webp',
    summary:
      'A modern online shopping experience with product discovery, categories and a responsive storefront.',
    description:
      'An e-commerce project designed around a clean shopping experience, accessible product information and responsive layouts.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Product browsing',
      'Category-based discovery',
      'Responsive product cards',
      'Shopping-focused interface',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'netflix-clone',
    title: 'Streaming Platform UI',
    category: 'Frontend',
    year: '2026',
    featured: true,
    image:
      'https://cdn.dribbble.com/users/11117586/screenshots/18963324/media/c4c8c30f53e82a5f9cb5c56781b78c17.jpg',
    summary:
      'A cinematic streaming interface featuring featured content, movie collections and a dark visual theme.',
    description:
      'A streaming platform interface concept focused on cinematic imagery, content discovery and intuitive navigation.',
    techStack: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
    features: [
      'Dark streaming interface',
      'Featured content section',
      'Movie and show collections',
      'Responsive layouts',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'evangadi-discussion-forum',
    title: 'Evangadi Discussion Forum',
    category: 'Full-Stack',
    year: '2026',
    featured: false,
    image:
      'https://wrapmarketusercontent.com/assets/items/screenshots/full/b7045fd3885d4adb94007467caee8861b1aa9f5507b5498db228a29883d2a060.webp',
    summary:
      'A community-based discussion application for sharing questions, knowledge and answers.',
    description:
      'A forum concept designed to make discussions easy to navigate and encourage clear knowledge sharing.',
    techStack: ['React', 'Node.js', 'Express', 'MySQL'],
    features: [
      'Question and answer layout',
      'Discussion feed',
      'Community-focused design',
      'Responsive interface',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'weather-dashboard',
    title: 'Weather Dashboard',
    category: 'Frontend',
    year: '2026',
    featured: false,
    image:
      'https://cdn.dribbble.com/userupload/5015400/file/original-c61751cdfbfdaf884a0cc8493917fc1d.png',
    summary:
      'A weather dashboard concept displaying current conditions, forecast information and weather metrics.',
    description:
      'A visual weather application concept emphasizing readable forecasts, data hierarchy and a polished dark interface.',
    techStack: ['React', 'JavaScript', 'CSS', 'Weather API'],
    features: [
      'Current weather overview',
      'Forecast visualization',
      'Weather metrics',
      'Dark dashboard design',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'academic-advising-system',
    title: 'Academic Advising System',
    category: 'Full-Stack',
    year: '2026',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=85',
    summary:
      'An academic support platform concept for organizing advising information and student workflows.',
    description:
      'An academic system concept designed to organize student information and simplify advising-related workflows.',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    features: [
      'Student information views',
      'Academic workflow organization',
      'Clear information hierarchy',
      'Responsive layouts',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
  {
    slug: 'house-renting-system',
    title: 'House Renting System',
    category: 'Full-Stack',
    year: '2026',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    summary:
      'A rental platform concept for browsing properties and presenting housing information clearly.',
    description:
      'A property-focused web application concept emphasizing property discovery, useful listing information and responsive design.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Property listing cards',
      'Property details',
      'Rental-focused browsing',
      'Responsive interface',
    ],
    github: 'https://github.com/tsegazeab86',
    live: '',
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
