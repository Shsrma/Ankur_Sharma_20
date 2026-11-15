export interface ProjectCardData {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  timeline: string;
  highlights: string[];
  image: string;
  category: string;
}

export const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    title: 'Hybrid Blockchain Cloud Storage',
    description:
      'A secure decentralized storage solution addressing data privacy and integrity. Combines the immutability of blockchain with the scalability of cloud storage to prevent unauthorized tampering.',
    technologies: ['Python', 'Blockchain', 'Advanced Encryption', 'SHA-256', 'Cloud Architecture'],
    github: 'https://github.com/Shsrma/ASproject_hybrid',
    timeline: 'Jul 2025 – Nov 2025',
    category: 'Security & Web3',
    image: 'https://placehold.co/600x400/0f172a/0ea5e9?text=Blockchain+Storage',
    highlights: [
      'Implemented SHA-256 cryptographic hashing for tamper-proof data verification.',
      'Designed a hybrid architecture reducing storage costs by 40% while maintaining security.',
      'Built secure file upload/retrieval workflows ensuring zero-knowledge privacy.',
    ],
  },
  {
    title: 'Real-time Chat Application',
    description:
      'A full-stack, enterprise-grade real-time communication platform featuring instant messaging, media sharing, and modern chat features.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'WebRTC'],
    github: 'https://github.com/Shsrma/Chat-Application-AS2',
    timeline: '2026',
    category: 'Full Stack & WebSockets',
    image: 'https://placehold.co/600x400/0f172a/f59e0b?text=Chat+Application',
    highlights: [
      'Engineered real-time bidirectional communication using Socket.io and WebRTC.',
      'Developed a scalable MERN backend to support multiple concurrent users.',
      'Designed a responsive, modern UI mimicking industry-leading chat apps.',
    ],
  },
  {
    title: 'MERN Stack Authentication System',
    description:
      'A secure full-stack authentication application with user login and registration built on the MERN Stack. Features JWT-based authentication and protected routing to ensure safe session management.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    github: 'https://github.com/Shsrma/Authentication-System',
    timeline: '2025',
    category: 'Full Stack',
    image: 'https://placehold.co/600x400/0f172a/22c55e?text=MERN+Auth+System',
    highlights: [
      'Implemented JWT-based authentication and protected routing mechanisms.',
      'Designed responsive frontend interfaces and backend REST APIs.',
      'Improved security and session management using encrypted authentication workflows.',
    ],
  },
  {
    title: 'Credit Card Fraud Detection',
    description:
      'Real-time transaction monitoring system designed to identify and prevent fraudulent credit card activities using advanced machine learning algorithms.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'MySQL', 'REST API'],
    github: 'https://github.com/Shsrma/CCRD',
    timeline: 'Jul 2025 – Nov 2025',
    category: 'AI & Data Science',
    image: 'https://placehold.co/600x400/0f172a/a855f7?text=Fraud+Detection',
    highlights: [
      'Processed and balanced a dataset of over 200k transactions for model training.',
      'Achieved 94% detection accuracy using Random Forest and Logistic Regression.',
      'Developed a modular backend to serve predictions in real-time.',
    ],
  },
  {
    title: 'Disease Prediction Model',
    description:
      'Healthcare capability demonstrator predicting potential diseases based on user-reported symptoms, aiding in early diagnosis and awareness.',
    technologies: ['Python', 'NumPy', 'Matplotlib', 'Machine Learning', 'Data Viz'],
    github: 'https://github.com/Shsrma/Disease-Prediction',
    timeline: '2024',
    category: 'Healthcare AI',
    image: 'https://placehold.co/600x400/0f172a/ec4899?text=Disease+Prediction',
    highlights: [
      'Optimized model performance to ~85% accuracy via hyperparameter tuning.',
      'Created intuitive data visualizations to explain model predictions.',
      'Integrated symptom checking logic with a user-friendly input interface.',
    ],
  },
];
