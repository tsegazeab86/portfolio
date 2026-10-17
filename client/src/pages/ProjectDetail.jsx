import { ArrowLeft, ExternalLink, Sparkles, Code2, Layers, CheckCircle2 } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GithubIcon } from '../components/BrandIcons.jsx'
import PageTransition from '../components/PageTransition.jsx'
import { ErrorState } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'

// Fallback static project details dictionary with rich, expanded overviews
const staticProjects = {
  'aeropulse-weather-dashboard': {
    title: 'AeroPulse Weather Dashboard',
    category: 'Frontend',
    summary: 'Real-time weather analytics dashboard consuming global weather APIs with interactive charting, location search, and dynamic responsive themes.',
    description: `AeroPulse is an enterprise-grade weather analytics application built to give users immediate access to precise meteorological insights and high-frequency atmospheric data. Designed with a modular React architecture and styled using Tailwind CSS, the platform delivers fluid responsiveness across mobile devices, tablets, and high-resolution desktop displays.

At its core, AeroPulse interfaces directly with global RESTful weather APIs to parse current temperature readings, barometric pressure, wind vector trajectories, humidity percentages, and UV indices. The application features automatic IP and browser geolocation fallback, allowing users to obtain real-time local forecasts instantly upon landing.

For predictive analysis, AeroPulse renders 7-day extended forecasts accompanied by dynamic temperature and precipitation trends visualized using Chart.js. Users can toggle seamlessly between Celsius and Fahrenheit units, save frequently searched municipal coordinates to persistent local browser storage, and switch between dark ambient and bright high-contrast visual themes without performance degradation.`,
    techStack: ['React.js', 'Tailwind CSS', 'OpenWeather API', 'Chart.js', 'Vite', 'Vercel'],
    image: '/images/aeropulse.png',
    githubUrl: 'https://github.com/tsegayemekonnen/aeropulse-weather',
    liveUrl: 'https://aeropulse.vercel.app',
    status: 'Deployed / Production',
    features: [
      'Interactive Temperature & Humidity Charting via Chart.js',
      'Automatic IP & Browser Geolocation Weather Fetching',
      '7-Day Predictive Atmospheric Trend Analysis',
      'Dark / Light Ambient HUD Theme Toggling',
      'Persistent Favorite Location Bookmarks in LocalStorage'
    ]
  },
  'netflix-clone': {
    title: 'Netflix Web Application',
    category: 'Frontend',
    summary: 'Streaming platform clone utilizing TMDB REST APIs for movie trailer fetching, interactive slider components, and dynamic video playback interfaces.',
    description: `This web application is a high-fidelity video streaming frontend inspired by Netflix, engineered to showcase modern client-side performance, async data fetching, and fluid UI animation. The project integrates seamlessly with The Movie Database (TMDB) REST API to pull live movie catalogs, trending series, top-rated media, and genre-specific lists in real time.

The application implements dynamic hero banners that showcase featured titles with auto-preview capabilities. Browsing is powered by custom horizontal media rails equipped with smooth touch and wheel scrolling, lazy-loaded poster assets, and hover elevation effects that maintain steady frame rates.

When a user selects a title, an interactive modal backdrop opens to display deep media details—including release dates, runtime metrics, synopsis overviews, and embedded HD video trailers fetched asynchronously via YouTube API integration. Material-UI and custom Tailwind CSS primitives ensure cross-browser compatibility and dark-mode aesthetic polish.`,
    techStack: ['React.js', 'TMDB API', 'Tailwind CSS', 'Axios', 'YouTube Trailer API', 'Vercel'],
    image: '/images/netflix.png',
    githubUrl: 'https://github.com/tsegayemekonnen/netflix-clone',
    liveUrl: 'https://netflix-clone.vercel.app',
    status: 'Deployed / Production',
    features: [
      'Dynamic Movie Banner Showcase with Auto-Rotating Trailers',
      'Genre-Categorized Horizontal Scrolling Media Rail',
      'Interactive Modal Video Player overlaying YouTube Embeds',
      'Optimized Async Image Lazy-Loading & Skeleton Fallbacks',
      'Responsive Mobile & Desktop Navigation Rails'
    ]
  },
  'amazon-clone': {
    title: 'Amazon E-Commerce Clone',
    category: 'Backend',
    summary: 'Backend e-commerce services and APIs featuring Stripe payment processing, user authentication, cart state management, and Firestore transaction logs.',
    description: `A full-stack e-commerce solution engineered to handle the end-to-end shopping workflow—from user registration and catalog navigation to secure multi-currency payment checkout and cloud order verification.

The application leverages Node.js and Express.js on the backend deployed on Render to expose REST API endpoints that handle server-side cart calculations and secure Stripe payment intents. Upon transaction approval, webhook listeners construct order confirmation payloads and write structured transactional records into Firebase Firestore.

On the frontend, Redux state management ensures seamless global access to user basket counts, price summaries, and authentication tokens. Firebase Auth governs secure user login sessions, password resets, and session persistence across page reloads.`,
    techStack: ['Node.js', 'Express.js', 'React.js', 'Stripe API', 'Firebase Firestore', 'Render'],
    image: '/images/amazon.png',
    githubUrl: 'https://github.com/tsegayemekonnen/amazon-clone',
    liveUrl: 'https://amazon-clone.vercel.app',
    status: 'Deployed / Production',
    features: [
      'Stripe Payment Gateway Integration for Checkout Intents',
      'Firebase Firestore Cloud Transaction & Order History Logging',
      'JWT Authentication & Protected API Endpoints on Render',
      'Global Redux State Management for Cart Operations',
      'Server-Side Total Calculation to Prevent Client-Side Price Tampering'
    ]
  },
  'evangadi-forum': {
    title: 'Evangadi Discussion Forum',
    category: 'Backend',
    summary: 'Community discussion forum backend service with user authentication, question/answer thread handling, and relational cloud database schema.',
    description: `Evangadi Discussion Forum is a community-driven Q&A platform backend built to facilitate technical discussions, peer learning, and organized thread management. Engineered using Node.js and Express.js, the backend communicates with a relational MySQL database deployed on cloud infrastructure.

The core service architecture strictly enforces secure user authentication via Bcrypt password hashing and JSON Web Tokens (JWT). Protected middleware routes prevent unauthorized access to question submission and answer posting endpoints, verifying user identity headers before execution.

The database schema utilizes relational foreign key cascading to maintain data integrity between user accounts, main questions, and nested answers. Query optimization techniques—such as indexed user lookups and parameterized SQL queries—protect against SQL injection attacks while maintaining minimal API response latency.`,
    techStack: ['Node.js', 'Express.js', 'MySQL', 'JWT Authentication', 'Bcrypt', 'Render'],
    image: '/images/forum.png',
    githubUrl: 'https://github.com/tsegayemekonnen/evangadi-forum',
    liveUrl: 'https://evangadi-forum.render.com',
    status: 'Deployed / Active API',
    features: [
      'RESTful API Endpoints for Questions & Threaded Answers',
      'Bcrypt Password Hashing & JWT Bearer Token Security',
      'Relational MySQL Schema with Foreign Key Cascading',
      'Parameterized Queries Preventing SQL Injection',
      'Cloud Database Hosting Deployed on Render'
    ]
  },
  'inventory-management-system': {
    title: 'Inventory Management System',
    category: 'Backend',
    summary: 'Backend inventory control pipeline and database architecture managing stock tracking, category management, sales analytics, and transactional data logging.',
    description: `Designed for small to medium enterprise environments, this Inventory Management System provides centralized control over stock levels, supplier accounts, product categories, and daily sales transactions. Built on PHP and MySQL, the system eliminates manual record-keeping errors through automated balance calculations.

The platform includes automated threshold monitoring that flags products dropping below minimum stock quantities, notifying administrators to reorder before stockouts occur. Relational tables link items directly to supplier profiles, purchase costs, and retail prices, enabling accurate gross profit margin calculations.

The dashboard features built-in reporting tools that export inventory summaries, supplier audit logs, and sales transaction history. Bootstrap and custom JavaScript handle administrative form validations, data tables, and modal workflows.`,
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'XAMPP'],
    image: '/images/inventory.png',
    githubUrl: 'https://github.com/tsegayemekonnen/inventory-management',
    liveUrl: 'https://inventory.example.com',
    status: 'Completed',
    features: [
      'Stock Level Threshold Alerts & Low Stock Notifications',
      'Supplier & Category Relational Data Architecture',
      'Transactional Sales Analytics & Profit Margins Reporting',
      'Role-Based Administrator Control Dashboard',
      'CSV / PDF Report Generation for Inventory Audits'
    ]
  },
  'academic-advising-system': {
    title: 'Academic Advising System',
    category: 'Full-Stack',
    summary: 'University advising management portal supporting Student, Advisor, Registrar, and Admin workflows with role-based routing and query processing.',
    description: `Engineered specifically for Injibara University, the Academic Advising System digitizes student course registration clearance, advisor appointments, and GPA progress monitoring into a single unified full-stack web application.

Built using React with Vite on the frontend and Node.js with Express and MySQL on the backend, the platform implements granular Role-Based Access Control (RBAC). Students can submit advising requests, review degree audit progress, and verify prerequisites. Academic Advisors receive structured queues to approve course schedules, leave official guidance notes, or flag academic probation status.

Registrars and Administrators maintain master portals to manage university course offerings, assign faculty advisors, manage department rosters, and review system-wide analytics. Prepared MySQL query statements ensure database integrity under concurrent user access.`,
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'Vite'],
    image: '/images/advising.png',
    githubUrl: 'https://github.com/tsegayemekonnen/academic-advising',
    liveUrl: 'https://advising.injibara.edu.et',
    status: 'University System / Active',
    features: [
      'Multi-Role Access Control (Student, Advisor, Registrar, Admin)',
      'Automated Course Registration Eligibility & Prerequisite Checking',
      'Student Academic Record & GPA Degree Audit Portal',
      'Advisor Appointment Scheduling & Direct Query Threads',
      'Prepared SQL Query Execution for High Concurrency Integrity'
    ]
  },
  'house-renting-system': {
    title: 'House Renting & Tenant System',
    category: 'Full-Stack',
    summary: 'Full-stack property rental platform featuring landlord and tenant analytics dashboards, role authorization, and property booking pipelines.',
    description: `A full-stack web application designed to bridge property owners and potential tenants through a centralized, transparent rental marketplace. Developed with PHP, MySQL, JavaScript, and Bootstrap, the platform streamlines house searches, tenancy applications, and property listing management.

Tenants can filter properties by location, monthly rental price, room count, and available amenities. Each listing features an interactive image carousel, address mapping, and landlord contact details. Integrated booking pipelines allow tenants to schedule property viewings or submit lease requests directly online.

Landlords access specialized analytics dashboards to manage property availability statuses, review incoming tenant applications, monitor rental payment histories, and update listing details in real time.`,
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'XAMPP'],
    image: '/images/houserent.png',
    githubUrl: 'https://github.com/tsegayemekonnen/house-renting',
    liveUrl: 'https://houserent.example.com',
    status: 'Completed',
    features: [
      'Property Search, Price Filtering & Reservation Pipeline',
      'Landlord Dashboard for Rent Tracking & Tenant Logs',
      'Secure User Authentication & Profile Verification',
      'Interactive Property Image Gallery & Amenities Badges',
      'Relational Database Architecture for Property & Booking Records'
    ]
  }
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: apiProject, loading, error, refetch } = useFetch(
    (cfg) => portfolioApi.getProject(slug, cfg),
    [slug]
  )

  // Use API response if available; otherwise fall back to static data matching the slug
  const project = apiProject || staticProjects[slug] || staticProjects['aeropulse-weather-dashboard']

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (project) document.title = `${project.title} | Tsegaye Mekonnen`
    return () => {
      document.title = 'Tsegaye Mekonnen | Full-Stack Web Developer'
    }
  }, [project])

  return (
    <PageTransition>
      <section className="relative min-h-screen py-28 bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          
          {/* Back Navigation */}
          <Link
            to="/#projects"
            className="group mb-8 inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Projects</span>
          </Link>

          {/* Loading Skeleton */}
          {loading && !project && (
            <div className="flex flex-col gap-6" role="status" aria-label="Loading project">
              <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
              <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
            </div>
          )}

          {/* Error State */}
          {error && !project && (
            <ErrorState
              message={error}
              onRetry={error === 'Project not found.' ? undefined : refetch}
            />
          )}

          {/* Project Details Article */}
          {project && (
            <article className="flex flex-col gap-10">
              
              {/* Header Info */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                    {project.category || 'Engineering Project'}
                  </span>
                  {project.status && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 size={14} />
                      {project.status}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-black sm:text-5xl tracking-tight text-slate-900 dark:text-slate-100">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
                  {project.summary}
                </p>
              </div>

              {/* Preview Image Frame */}
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-900">
                <img
                  src={project.image || '/images/project-placeholder.png'}
                  alt={`${project.title} preview`}
                  className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 group-hover:scale-102"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
              </div>

              {/* Action Buttons Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0c101d]/80 backdrop-blur-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Project Resources & Links
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-mono text-xs font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-colors"
                    >
                      <GithubIcon size={16} />
                      <span>Source Code</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-mono text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 shadow-xl shadow-cyan-500/20 hover:scale-102 transition-transform"
                    >
                      <ExternalLink size={16} />
                      <span>Launch Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Expanded Detailed Overview Section */}
              <div className="flex flex-col gap-8">
                
                {/* Deep Overview Content */}
                <div className="p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0c101d]/80 backdrop-blur-xl shadow-lg">
                  <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                    <Sparkles size={20} className="text-cyan-500" />
                    <span>In-Depth Architecture Overview</span>
                  </h2>
                  <div className="space-y-4 leading-relaxed text-sm sm:text-base text-slate-600 dark:text-slate-300 whitespace-pre-line">
                    {project.description || project.summary}
                  </div>
                </div>

                {/* Key Engineering Features */}
                {project.features && project.features.length > 0 && (
                  <div className="p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0c101d]/80 backdrop-blur-xl shadow-lg">
                    <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100 mb-5 flex items-center gap-2">
                      <Code2 size={20} className="text-cyan-500" />
                      <span>Key Engineering Features</span>
                    </h2>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <span className="h-2 w-2 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack Badges */}
                <div className="p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0c101d]/80 backdrop-blur-xl shadow-lg">
                  <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100 mb-5 flex items-center gap-2">
                    <Layers size={20} className="text-cyan-500" />
                    <span>Technologies & Engineering Stack</span>
                  </h2>
                  <ul className="flex flex-wrap gap-2.5">
                    {project.techStack?.map((t) => (
                      <li
                        key={t}
                        className="px-3.5 py-2 rounded-xl font-mono text-xs font-bold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 transition-colors"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </article>
          )}

        </div>
      </section>
    </PageTransition>
  )
}