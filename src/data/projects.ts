export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Full Stack' | 'AI & Data Science' | 'Security & Cloud';
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  timeline: string;
  status: 'Completed' | 'In Progress';
  featured: boolean;
  image: string;
  architectureNotes?: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'supportsphere-ai',
    slug: 'supportsphere-ai',
    title: 'SupportSphere AI',
    subtitle: 'MERN ticket platform with Google Gemini ticket analysis',
    description:
      'A full-stack ticket management platform built with React, Node.js, Express and MongoDB. Google Gemini suggests a category, priority, summary and next action for each ticket, with a keyword-based fallback. Includes JWT login with OTP two-factor and 10-level role-based access.',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Google Gemini API', 'JWT'],
    githubUrl: 'https://github.com/Shsrma/SupportSphere-AI',
    timeline: '2026',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/06b6d4?text=SupportSphere+AI',
    highlights: [
      'Google Gemini suggests category, priority, summary and next action for each ticket, with a keyword-based fallback.',
      'JWT login with OTP two-factor, passkey endpoints and 10-level role-based access, with CI tests.',
    ],
  },
  {
    id: 'credit-card-fraud-detection',
    slug: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection (CCRD)',
    subtitle: 'Fraud scoring API and dashboard: calibrated XGBoost model plus configurable rules',
    description:
      'A fraud scoring API and dashboard built with Python, FastAPI, React and TypeScript. A calibrated XGBoost model is combined with configurable rules to approve, review or decline each transaction, and the decision comes with its reasons.',
    category: 'AI & Data Science',
    technologies: ['Python', 'FastAPI', 'XGBoost', 'React', 'TypeScript', 'Docker'],
    githubUrl: 'https://github.com/Shsrma/CCRD',
    timeline: '2025 – 2026',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/a855f7?text=Fraud+Detection',
    architectureNotes:
      'The model score and the rule checks are combined into one decision (approve, review or decline) returned with its reasons. Measured on held-out synthetic data: 0.94 ROC-AUC and 0.65 PR-AUC.',
    highlights: [
      'Calibrated XGBoost model combined with configurable rules to approve, review or decline a transaction, with reasons.',
      '0.94 ROC-AUC and 0.65 PR-AUC on held-out synthetic data.',
      'Tenant isolation, Docker and CI.',
    ],
  },
  {
    id: 'hybrid-blockchain-cloud-storage',
    slug: 'hybrid-blockchain-cloud-storage',
    title: 'Hybrid Blockchain Cloud Storage System',
    subtitle: 'IPFS file storage with a tamper-evident SHA-256 hash-linked ledger',
    description:
      'A file storage API built with Python and Flask that keeps files on IPFS and records them in a tamper-evident, SHA-256 hash-linked ledger. A separate Java microservice independently recomputes and verifies the block hashes.',
    category: 'Security & Cloud',
    technologies: ['Python', 'Flask', 'Java', 'IPFS', 'Docker', 'SHA-256'],
    githubUrl: 'https://github.com/Shsrma/ASproject_hybrid',
    timeline: '2025 – 2026',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/0ea5e9?text=Hybrid+Blockchain+Storage',
    highlights: [
      'File storage API that keeps files on IPFS and records them in a tamper-evident SHA-256 hash-linked ledger.',
      'Java microservice that independently recomputes and verifies block hashes, with automated tests.',
    ],
  },
  {
    id: 'shree-creation',
    slug: 'shree-creation',
    title: 'Shree Creation',
    subtitle: 'Bilingual catalogue and admin system for a Jaipur signage workshop',
    description:
      'A bilingual (English/Hindi) catalogue and admin system for a signage workshop in Jaipur, built with React, Node.js, Express, MongoDB and Cloudinary. Covers enquiries, order tracking, payments and GST PDF invoices.',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    githubUrl: 'https://github.com/Shsrma/Shree-creation-v2',
    timeline: '2026',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/f97316?text=Shree+Creation',
    highlights: [
      'Bilingual (English/Hindi) catalogue and admin system.',
      'Enquiries, order tracking, payments and GST PDF invoices.',
    ],
  },
  {
    id: 'disease-prediction-system',
    slug: 'disease-prediction-system',
    title: 'Disease Prediction System',
    subtitle: 'Supervised learning models that predict a likely disease from symptoms',
    description:
      'Trained and compared supervised learning models that predict a likely disease from symptom data.',
    category: 'AI & Data Science',
    technologies: ['Python', 'Machine Learning', 'Supervised Learning'],
    githubUrl: 'https://github.com/Shsrma',
    timeline: '2024',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/ec4899?text=Disease+Prediction',
    highlights: [
      'Trained and compared supervised learning models that predict a likely disease from symptom data.',
    ],
  },
  {
    id: 'mern-auth-system',
    slug: 'mern-auth-system',
    title: 'MERN Stack Authentication System',
    subtitle: 'JWT authentication with refresh tokens, Google sign-in and TOTP two-factor',
    description:
      'A full-stack authentication system built with MongoDB, Express.js, React and Node.js. Passwords are hashed with bcrypt, and login issues a 15-minute JWT access token plus a 7-day refresh token in an httpOnly cookie. Supports Google sign-in through Firebase and authenticator-app (TOTP) two-factor login with QR code setup.',
    category: 'Full Stack',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'bcrypt', 'Firebase Auth', 'Speakeasy (TOTP)'],
    githubUrl: 'https://github.com/Shsrma/Authentication-System',
    timeline: '2025',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/22c55e?text=MERN+Authentication',
    architectureNotes:
      'An Axios interceptor refreshes the access token and retries the request when the API returns 401, and protected React routes send signed-out users to the login page. The API also uses Helmet security headers and rate limiting.',
    highlights: [
      'Short-lived JWT access tokens with refresh tokens kept in httpOnly, SameSite=strict cookies.',
      'Automatic token refresh on 401 responses and protected React routes that redirect to login.',
      'TOTP two-factor login with QR code setup, Google sign-in via Firebase, Helmet and rate limiting.',
    ],
  },
  {
    id: 'real-time-chat-application',
    slug: 'real-time-chat-application',
    title: 'Real-time Chat Application',
    subtitle: 'Real-time messaging with Socket.io on the MERN stack',
    description:
      'A full-stack chat application built with MongoDB, Express, React and Node.js. Messages are sent in real time with Socket.io and saved to MongoDB, with chat rooms, typing and online-presence events, and sent / delivered / seen message status.',
    category: 'Full Stack',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'JWT', 'Zustand'],
    githubUrl: 'https://github.com/Shsrma/Chat-Application-AS2',
    timeline: '2026',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/f59e0b?text=Real-time+Chat',
    architectureNotes:
      'Socket connections are authenticated with a JWT. Each user joins a personal room and a room per chat, and new messages are pushed to the other participants. Message status moves from sent to delivered to seen and is stored in MongoDB.',
    highlights: [
      'Real-time messaging over Socket.io, with messages saved to MongoDB.',
      'Socket.io events for joining chat rooms, typing indicators and online presence.',
      'Message status tracking (sent, delivered, seen) stored in MongoDB.',
    ],
  },
  {
    id: 'personal-portfolio',
    slug: 'personal-portfolio',
    title: 'Smart Professional Portfolio 2.0',
    subtitle: 'Developer portfolio built with React, TypeScript and Tailwind CSS, deployed on Netlify',
    description:
      'Personal portfolio built with React 18, TypeScript, Vite, Tailwind CSS and Framer Motion. Content comes from shared data files, it supports dark and light themes, and the contact form is handled by Netlify Forms.',
    category: 'Full Stack',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Netlify Forms'],
    githubUrl: 'https://github.com/Shsrma/Ankur_Sharma_20',
    liveUrl: 'https://ankursharma-20.netlify.app/',
    timeline: '2026',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/38bdf8?text=Smart+Portfolio+2.0',
    architectureNotes:
      'Profile, project, skill and certificate data live in src/data and are kept separate from the UI pages. The site is deployed on Netlify.',
    highlights: [
      'Certificates linked to their PDFs and official verification pages.',
      'Contact form handled by Netlify Forms with a honeypot and spam filtering.',
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
