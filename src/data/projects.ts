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
    subtitle: 'AI-powered customer support system with conversational NLP',
    description:
      'An intelligent automated customer support system built with Python and Natural Language Processing (NLP). Designed with modular backend architecture supporting automated query resolution, conversation flow management, and context-aware intelligent response generation.',
    category: 'AI & Data Science',
    technologies: ['Python', 'Natural Language Processing', 'AI', 'Conversation Management', 'RESTful APIs'],
    githubUrl: 'https://github.com/Shsrma/SupportSphere-AI',
    timeline: '2026',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/06b6d4?text=SupportSphere+AI',
    architectureNotes:
      'Engineered an NLP intent classification and entity extraction pipeline that processes incoming client queries, matches knowledge context, and delivers rapid, human-like automated resolutions.',
    highlights: [
      'Built an AI-powered customer support system using NLP for automated query handling.',
      'Designed backend architecture supporting conversation management and intelligent response generation.',
      'Optimized response latency and integrated structured intent fallback mechanics.',
    ],
  },
  {
    id: 'credit-card-fraud-detection',
    slug: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection System',
    subtitle: 'ML-based anomaly classification for high-volume transactions',
    description:
      'A machine learning fraud detection pipeline engineered to detect anomalies and fraudulent activities in imbalanced transactional datasets. Integrates feature engineering, SMOTE balancing, and robust classification techniques with relational MySQL persistence.',
    category: 'AI & Data Science',
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'MySQL', 'Pandas', 'Anomaly Detection'],
    githubUrl: 'https://github.com/Shsrma/CCRD',
    timeline: '2025',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/a855f7?text=Fraud+Detection',
    architectureNotes:
      'Overcomes severe data imbalance using SMOTE resampling and tunes ensemble classifiers against ROC-AUC to minimize false positives in financial transactions.',
    highlights: [
      'Developed an ML-based fraud detection system with data preprocessing, feature engineering, and anomaly detection.',
      'Improved fraud prediction efficiency using classification techniques on transaction datasets.',
      'Constructed a reliable data pipeline persisting inference audit logs in MySQL.',
    ],
  },
  {
    id: 'hybrid-blockchain-cloud-storage',
    slug: 'hybrid-blockchain-cloud-storage',
    title: 'Hybrid Blockchain Cloud Storage System',
    subtitle: 'Cryptographic data integrity with distributed storage architecture',
    description:
      'A hybrid cloud storage system combining the tamper-resistance of blockchain verification with the high throughput of modern cloud storage. Implements SHA-256 cryptographic hashing to validate file integrity across upload, retrieval, and independent verification cycles.',
    category: 'Security & Cloud',
    technologies: ['Python', 'Blockchain', 'Cryptography', 'SHA-256 Hashing', 'Cloud Storage'],
    githubUrl: 'https://github.com/Shsrma/ASproject_hybrid',
    timeline: '2025',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/0ea5e9?text=Hybrid+Blockchain+Storage',
    architectureNotes:
      'Implements off-chain encrypted chunk storage paired with on-chain cryptographic hash logging, achieving cost-efficient immutability and verifiable file authenticity.',
    highlights: [
      'Designed a hybrid cloud storage architecture integrating blockchain verification for secure file integrity.',
      'Implemented SHA-256 hashing for upload, retrieval, and validation of stored files.',
      'Focused on security, scalability, and immutability in distributed systems.',
    ],
  },
  {
    id: 'disease-prediction-system',
    slug: 'disease-prediction-system',
    title: 'Disease Prediction System',
    subtitle: 'Supervised diagnostic classification using clinical symptom indicators',
    description:
      'A healthcare machine learning model trained to predict probable conditions based on patient symptom inputs. Evaluates decision trees, random forests, and naive bayes classifiers with systematic preprocessing and model performance comparison.',
    category: 'AI & Data Science',
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'Data Preprocessing', 'Supervised Learning'],
    githubUrl: 'https://github.com/Shsrma',
    timeline: '2024',
    status: 'Completed',
    featured: true,
    image: 'https://placehold.co/600x400/0f172a/ec4899?text=Disease+Prediction',
    architectureNotes:
      'Translates categorical clinical symptom inputs into high-dimensional binary vectors, comparing classification accuracy across multiple supervised learning models.',
    highlights: [
      'Built a machine-learning-based disease prediction system using symptom data.',
      'Applied supervised learning, preprocessing, model comparison, and evaluation techniques.',
      'Delivered clean prediction confidence metrics and feature importance insights.',
    ],
  },
  {
    id: 'mern-auth-system',
    slug: 'mern-auth-system',
    title: 'MERN Stack Authentication System',
    subtitle: 'Production-ready authentication and RBAC session security',
    description:
      'A secure full-stack authentication system built with MongoDB, Express.js, React.js, and Node.js. Features JWT token verification, salted password hashing with bcrypt, input sanitization middleware, and protected React Router guards.',
    category: 'Full Stack',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Bcrypt.js'],
    githubUrl: 'https://github.com/Shsrma/Authentication-System',
    timeline: '2025',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/22c55e?text=MERN+Authentication',
    architectureNotes:
      'Secures API routes with bearer token authentication, automated session expiration handling, and granular role authorization checks.',
    highlights: [
      'Developed token-based authentication with automated session refresh and expiry handling.',
      'Engineered protected frontend routing guards preventing unauthorized route access.',
      'Implemented defensive backend validation middleware for credential payloads.',
    ],
  },
  {
    id: 'real-time-chat-application',
    slug: 'real-time-chat-application',
    title: 'Real-time Chat Application',
    subtitle: 'Bidirectional messaging with WebSockets and MERN architecture',
    description:
      'A full-stack communication platform featuring instant messaging, online presence tracking, room management, and responsive chat UI with WebSocket bidirectional streaming.',
    category: 'Full Stack',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'WebSockets'],
    githubUrl: 'https://github.com/Shsrma/Chat-Application-AS2',
    timeline: '2026',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/f59e0b?text=Real-time+Chat',
    architectureNotes:
      'Architected with event-driven Socket.io socket pools, message delivery acknowledgments, and database persistence.',
    highlights: [
      'Built low-latency real-time messaging pipeline using WebSockets.',
      'Engineered room partitioning and live user typing indicators.',
      'Implemented optimistic UI message updates for fluid responsiveness.',
    ],
  },
  {
    id: 'personal-portfolio',
    slug: 'personal-portfolio',
    title: 'Smart Professional Portfolio 2.0',
    subtitle: 'Modern, secure, and responsive developer portfolio with Netlify CI/CD',
    description:
      'High-performance personal portfolio built with React 18, TypeScript, Tailwind CSS, Framer Motion, and Node.js API integration. Incorporates single-source canonical data architecture, dark/light theme persistence, and strict privacy protection.',
    category: 'Full Stack',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
    githubUrl: 'https://github.com/Shsrma',
    liveUrl: 'https://ankursharma-20.netlify.app/',
    timeline: '2026',
    status: 'Completed',
    featured: false,
    image: 'https://placehold.co/600x400/0f172a/38bdf8?text=Smart+Portfolio+2.0',
    architectureNotes:
      'Engineered modular separation between profile data, UI pages, and integration services, coupled with Netlify automated CI/CD.',
    highlights: [
      '100% responsive across mobile, tablet, and desktop viewports.',
      'Integrated verifiable academic, Coursera, and internship completion certificates.',
      'Strict privacy enforcement: contact form privacy guarantee and hidden phone protection.',
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
