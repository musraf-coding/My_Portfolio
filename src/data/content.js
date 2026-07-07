export const profile = {
  name: 'Musraf Ali A',
  role: 'Flutter Developer',
  location: 'Chennai, India',
  experience: '1 Year',
  education: 'B.Sc Computer Science',
  email: 'musraf2107@gmail.com',
  phone: '+91 6381429276',
  github: 'https://github.com/musraf-coding',
  linkedin: 'https://www.linkedin.com/in/musraf0721/',
  instagram: 'https://www.instagram.com/madebymusraf/',
  whatsapp: 'https://wa.me/916381429276',
  resumeUrl: '/resume-musraf-ali.pdf',
};

export const heroWords = ['Flutter Developer', 'Cross-Platform Engineer', 'Full Stack Builder'];

export const aboutParagraphs = [
  `I'm a Flutter Developer with 1 year of hands-on experience building cross-platform mobile applications that ship — not just prototypes that demo well once. My day-to-day is Dart, Provider for state, SQLite for local persistence, Firebase Authentication for user identity, and REST APIs wired through a clean, testable service layer.`,
  `I care about architecture as much as pixels: a responsive UI that behaves the same on a 5-inch phone and a foldable is table stakes, but the app should also be easy to extend six months later. That's why I default to Clean Architecture patterns — clear separation between UI, business logic, and data — even on smaller projects.`,
  `Alongside Flutter, I hold working knowledge across the full stack — React, Node.js, Express, MongoDB and Laravel — which means I can integrate an app end-to-end, debug an API issue without waiting on a backend teammate, and speak the same language as the rest of the engineering team. I'm a continuous learner: every project is a chance to tighten the architecture I used on the last one.`,
];

export const aboutHighlights = [
  { label: '1 Year', detail: 'Production Flutter experience' },
  { label: 'Clean Arch', detail: 'Layered, testable codebases' },
  { label: 'Full Stack', detail: 'React · Node · Laravel' },
];

export const techStack = [
  {
    id: 'mobile',
    title: 'Mobile · Flutter',
    icon: 'flutter',
    primary: true,
    description: 'Where I spend most of my time — building and shipping.',
    items: ['Flutter', 'Dart', 'Provider', 'Firebase', 'SQLite', 'API Integration'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'frontend',
    description: 'Supporting web surfaces around the mobile product.',
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'backend',
    description: 'APIs the app actually talks to.',
    items: ['Node.js', 'Express', 'Laravel'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    description: 'Where the data lives, locally and remotely.',
    items: ['MongoDB', 'MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    icon: 'tools',
    description: 'How the work gets from idea to release build.',
    items: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Postman'],
  },
];

export const flutterProjects = [
  {
    id: 'bikeshow',
    tag: 'Production Flutter Application',
    title: 'BikeShow',
    description:
      'A production Flutter application for showcasing and browsing bike listings, built with a focus on smooth navigation, real device performance, and a UI that reads as native on both Android and iOS.',
    features: [
      'Browse & filter bike listings with instant search',
      'Detail screens with image gallery and specs',
      'Offline-first caching so listings load without a connection',
      'Smooth page transitions and skeleton loading states',
    ],
    stack: ['Flutter', 'Dart', 'Provider', 'SQLite', 'REST API'],
    architecture: 'Clean Architecture — presentation, domain, and data layers kept independent so the UI can be re-skinned without touching business logic.',
    contribution: 'Owned the app end-to-end: state management, offline caching layer, and the API integration connecting listings to a live backend.',
    screen: 'listing',
  },
  {
    id: 'api-framework',
    tag: 'Developer Tooling',
    title: 'Flutter API Integration Framework',
    description:
      'A reusable framework I built to standardize how every Flutter app I ship talks to a backend — so authentication, error handling, and retries aren\'t reinvented per project.',
    features: [
      'Centralized Firebase Authentication flow (sign-in, refresh, sign-out)',
      'Repository Pattern wrapping REST endpoints behind clean interfaces',
      'Reusable service classes for GET/POST/PUT/DELETE with typed responses',
      'Unified error handling — network, auth, and validation errors surface consistently',
    ],
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'REST API'],
    architecture: 'Repository pattern sits between UI and network layer, so swapping a REST endpoint for GraphQL later would touch one file, not every screen.',
    contribution: 'Designed and built the entire framework, then reused it as the API layer for BikeShow and the Shopping Application below.',
    screen: 'auth',
  },
  {
    id: 'shopping-app',
    tag: 'E-Commerce Mobile App',
    title: 'Shopping Application',
    description:
      'A Material Design shopping app with local cart persistence and a responsive layout that adapts cleanly from compact phones to tablets.',
    features: [
      'Product catalog with category filters',
      'Cart and wishlist persisted locally via SQLite',
      'Responsive grid that reflows for tablet width',
      'Provider-driven state for cart totals and quantity updates',
    ],
    stack: ['Flutter', 'Provider', 'SQLite', 'Material Design'],
    architecture: 'Provider-based state management with a dedicated CartModel and ProductModel, keeping widgets declarative and free of business logic.',
    contribution: 'Built the cart and catalog modules, including the local persistence layer so cart state survives an app restart.',
    screen: 'shop',
  },
];

export const fullStackProjects = [
  {
    id: 'artisan-connect',
    tag: 'Full Stack Marketplace',
    title: 'Artisan Connect',
    description: 'A MERN-stack marketplace for handcrafted products — full product catalog, seller profiles, and a streamlined checkout flow.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/musraf-coding/Artisan-Connect',
    linkLabel: 'GitHub →',
  },
  {
    id: 'portfolio-web',
    tag: 'Personal Branding',
    title: 'Web Portfolio (Previous)',
    description: 'An earlier personal portfolio site — clean UI, scroll-based storytelling, and a contact flow, built before the Flutter-first rebuild.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://musraf.netlify.app/',
    linkLabel: 'View Project →',
  },
  {
    id: 'grocery',
    tag: 'Local Commerce',
    title: 'Grocery Shop',
    description: 'A grocery-based web project focused on product browsing, local shopping convenience, and practical commerce features.',
    stack: ['React', 'Node.js', 'MongoDB'],
    link: 'https://github.com/musraf-coding/grocery',
    linkLabel: 'GitHub →',
  },
];

export const experience = [
  {
    date: '2025 — Present',
    role: 'Flutter Developer',
    org: 'Brand Brain Solutions',
    description:
      'Building and maintaining production Flutter applications end-to-end — from Provider-driven state architecture to Firebase Authentication and REST API integration. Responsible for translating design specs into responsive, pixel-accurate UI, and for keeping each feature within a Clean Architecture structure so the codebase stays maintainable as the app grows.',
    tags: ['Flutter', 'Firebase', 'Clean Architecture', 'Provider'],
  },
  {
    date: 'Internship · 50 Days',
    role: 'Web Development Intern',
    org: 'Industry Internship Program',
    description:
      'Completed a structured 50-day internship with real industry exposure — professional Git workflows, code reviews, and cross-functional collaboration. Delivered practical project work as part of a team, reinforcing full-stack fundamentals that now support my Flutter API integration work.',
    tags: ['Git Workflow', 'Code Review', 'Team Collaboration'],
  },
  {
    date: 'Ongoing',
    role: 'Freelance Developer & Creator',
    org: 'Independent',
    description:
      'Shipping 40+ projects across mobile, web, and e-commerce domains, and building a public creator presence documenting the freelance and product-building journey in real time.',
    tags: ['Freelance', 'Content Creation'],
  },
];

export const services = [
  { title: 'Flutter App Development', description: 'End-to-end mobile apps for Android and iOS from one Dart codebase.' },
  { title: 'API Integration', description: 'REST API wiring with clean repository patterns and typed error handling.' },
  { title: 'Mobile UI Development', description: 'Responsive, Material-first interfaces tuned for real device sizes.' },
  { title: 'Firebase Integration', description: 'Authentication, and data sync wired in cleanly from day one.' },
  { title: 'REST API Development', description: 'Node.js and Express backends built to serve a mobile-first client.' },
  { title: 'Full Stack Development', description: 'When a project needs a web dashboard alongside the mobile app.' },
];

export const whyHireMe = [
  { title: 'Production Experience', description: 'A shipped app in the hands of real users, not just a portfolio demo.' },
  { title: 'Clean Architecture', description: 'Codebases built to be extended, not rewritten, six months in.' },
  { title: 'Performance Optimization', description: 'Attentive to build size, rebuild counts, and jank on real devices.' },
  { title: 'Responsive UI', description: 'One codebase that looks intentional from a compact phone to a tablet.' },
  { title: 'Problem Solving', description: 'Comfortable debugging across the API boundary, not just inside the app.' },
  { title: 'Agile Development', description: 'Used to sprints, standups, and shipping in small, reviewable increments.' },
];

export const certifications = [
  { title: 'Flutter Bootcamp', issuer: 'Completed', status: 'done' },
  { title: 'Next Certification', issuer: 'In progress', status: 'upcoming' },
];
