export interface SkillItem {
  name: string;
  category: 'languages' | 'databases' | 'web' | 'ml' | 'tools' | 'core' | 'exposure' | 'security';
  proficiency: 'Advanced' | 'Proficient' | 'Familiar';
  description?: string;
  verifiedIn?: string;
  iconName?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages utilized for software development, data engineering, and algorithms',
    skills: [
      {
        name: 'Python',
        category: 'languages',
        proficiency: 'Advanced',
        description: 'Primary language for ML modeling, data analysis, and backend systems.',
        verifiedIn: 'Fraud Detection (CCRD), Hybrid Blockchain Storage, Disease Prediction',
      },
      {
        name: 'JavaScript',
        category: 'languages',
        proficiency: 'Advanced',
        description: 'Modern ES6+, async/await, DOM manipulation, and interactive web UIs.',
        verifiedIn: 'Smart Portfolio 2.0, SkillFied Mentor, InternPe',
      },
      {
        name: 'Java',
        category: 'languages',
        proficiency: 'Proficient',
        description: 'Object-Oriented Programming (OOP), strong typing, and algorithm implementations.',
        verifiedIn: 'Hybrid Blockchain Storage (Java verification service), Coursework',
      },
      {
        name: 'C++',
        category: 'languages',
        proficiency: 'Proficient',
        description: 'High-performance computing, standard template library (STL), and pointer mechanics.',
        verifiedIn: 'Academic Problem Solving & Algorithms',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web & Mobile Technologies',
    description: 'Frontend, backend, full-stack, and mobile application frameworks',
    skills: [
      {
        name: 'React.js',
        category: 'web',
        proficiency: 'Advanced',
        description: 'Component architecture, custom hooks, reactive state, and cyber-glassmorphism UIs.',
        verifiedIn: 'Smart Portfolio 2.0, SkillFied Mentor, Peri Technologies',
      },
      {
        name: 'Node.js',
        category: 'web',
        proficiency: 'Proficient',
        description: 'Server runtime, asynchronous I/O, Express routing, and RESTful API endpoints.',
        verifiedIn: 'SkillFied Mentor, Authentication Services',
      },
      {
        name: 'Express.js',
        category: 'web',
        proficiency: 'Proficient',
        description: 'HTTP middleware pipelines, JSON error handling, and secure REST services.',
        verifiedIn: 'MERN Stack Applications & APIs',
      },
      {
        name: 'React Native',
        category: 'web',
        proficiency: 'Proficient',
        description: 'Cross-platform mobile UI engineering and native component integration.',
        verifiedIn: 'Peri Technologies (E-Commerce Mobile Features)',
      },
      {
        name: 'HTML5',
        category: 'web',
        proficiency: 'Advanced',
        description: 'Semantic document structure, accessibility standards, and SEO markup.',
        verifiedIn: 'InternPe & All Web Applications',
      },
      {
        name: 'CSS3',
        category: 'web',
        proficiency: 'Advanced',
        description: 'Flexbox, CSS Grid, custom keyframe animations, glassmorphism, and responsive layouts.',
        verifiedIn: 'InternPe, Smart Portfolio 2.0, UI Dashboards',
      },
      {
        name: 'RESTful APIs',
        category: 'web',
        proficiency: 'Proficient',
        description: 'API design, JSON payload formatting, status code conventions, and frontend integration.',
        verifiedIn: 'Peri Technologies, SkillFied Mentor',
      },
    ],
  },
  {
    id: 'ml',
    title: 'AI / Machine Learning & Concepts',
    description: 'Classification, anomaly detection and model evaluation, with NLP basics',
    skills: [
      {
        name: 'Machine Learning',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Supervised & unsupervised learning, model training, cross-validation, and metrics.',
        verifiedIn: 'Credit Card Fraud, Disease Prediction',
      },
      {
        name: 'NumPy',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Multi-dimensional arrays, vectorization, matrix algebra, and numeric computing.',
        verifiedIn: 'ML Pipelines & Data Analysis',
      },
      {
        name: 'Pandas',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'DataFrame operations, data wrangling, missing value imputation, and aggregations.',
        verifiedIn: 'Healthcare & Financial Datasets',
      },
      {
        name: 'Matplotlib',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Data visualization, histogram plots, ROC curves, and correlation heatmaps.',
      },
      {
        name: 'Scikit-learn',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Classification models, model training and evaluation metrics.',
        verifiedIn: 'Credit Card Fraud, Disease Prediction',
      },
      {
        name: 'XGBoost',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Gradient-boosted classification with probability calibration.',
        verifiedIn: 'Credit Card Fraud Detection (CCRD)',
      },
      {
        name: 'NLP basics',
        category: 'ml',
        proficiency: 'Familiar',
        description: 'Basic natural language processing concepts.',
      },
      {
        name: 'Feature Engineering',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Normalization, scaling, categorical one-hot encoding, and correlation pruning.',
        verifiedIn: 'Fraud Detection Dataset Preprocessing',
      },
      {
        name: 'Classification',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Multi-class and binary classification modeling with rigorous validation.',
        verifiedIn: 'Disease Prediction, Fraud Detection',
      },
      {
        name: 'Anomaly Detection',
        category: 'ml',
        proficiency: 'Proficient',
        description: 'Identifying outlier patterns, rare transaction spikes, and irregular distributions.',
        verifiedIn: 'Credit Card Fraud Detection System',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    description: 'Relational schema design, normalization, transactions, and document collections',
    skills: [
      {
        name: 'MySQL',
        category: 'databases',
        proficiency: 'Proficient',
        description: 'Relational 3NF schemas, indexed queries, joins, and foreign key relationships.',
        verifiedIn: 'Peri Technologies (GoDirect)',
      },
      {
        name: 'MongoDB',
        category: 'databases',
        proficiency: 'Proficient',
        description: 'Document collections, BSON schemas, aggregation pipelines, and Mongoose ODM.',
        verifiedIn: 'SkillFied Mentor, Real-Time Chat App',
      },
      {
        name: 'SQL',
        category: 'databases',
        proficiency: 'Proficient',
        description: 'Data definition language (DDL), aggregations, subqueries, and table optimization.',
        verifiedIn: 'Database Management Systems (DBMS)',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Cloud & Developer Tools',
    description: 'Version control, collaborative workflows, developer environments, and Linux',
    skills: [
      {
        name: 'Git',
        category: 'tools',
        proficiency: 'Advanced',
        description: 'Branch management, merge conflict resolution, commit hygiene, and rebasing.',
        verifiedIn: 'All Internships & 6+ Repositories',
      },
      {
        name: 'GitHub',
        category: 'tools',
        proficiency: 'Advanced',
        description: 'Pull requests, code reviews, issue tracking, and repository management.',
        verifiedIn: 'github.com/Shsrma',
      },
      {
        name: 'Linux',
        category: 'tools',
        proficiency: 'Proficient',
        description: 'Bash shell scripting, file system permissions, package management, and terminal tooling.',
        verifiedIn: 'Production Environment Deployment',
      },
      {
        name: 'VS Code',
        category: 'tools',
        proficiency: 'Advanced',
        description: 'Extension ecosystem, debugging configurations, linting, and workspace productivity.',
        verifiedIn: 'Daily Development Workflow',
      },
    ],
  },
  {
    id: 'exposure',
    title: 'Enterprise & Backend Exposure',
    description: 'Production frameworks, cloud infrastructure, and API testing applied in industry',
    skills: [
      {
        name: 'PHP',
        category: 'exposure',
        proficiency: 'Proficient',
        description: 'Server-side scripting, OOP architecture, and dynamic backend logic.',
        verifiedIn: 'Peri Technologies (GoDirect Technologies Inc)',
      },
      {
        name: 'Laravel',
        category: 'exposure',
        proficiency: 'Proficient',
        description: 'MVC architecture, Eloquent ORM, database migrations, and order consolidation APIs.',
        verifiedIn: 'Peri Technologies (Canadian E-Commerce Client)',
      },
      {
        name: 'AWS',
        category: 'exposure',
        proficiency: 'Familiar',
        description: 'S3 cloud bucket storage, EC2 basic instance management, and deployment workflows.',
        verifiedIn: 'Peri Technologies (GoDirect)',
      },
      {
        name: 'Postman',
        category: 'exposure',
        proficiency: 'Proficient',
        description: 'REST API testing, request payload inspection, environment variables, and endpoint auth.',
        verifiedIn: 'API Testing at Peri Technologies & SkillFied',
      },
    ],
  },
  {
    id: 'core',
    title: 'Core Computer Science Fundamentals',
    description: 'Academic foundations, software architecture, and systems engineering',
    skills: [
      {
        name: 'Data Structures & Algorithms (DSA)',
        category: 'core',
        proficiency: 'Proficient',
        description: 'Arrays, linked lists, trees, graphs, sorting, searching, and space/time analysis.',
        verifiedIn: 'VGU Engineering Coursework (CGPA 7.56/10)',
      },
      {
        name: 'Object-Oriented Programming (OOP)',
        category: 'core',
        proficiency: 'Advanced',
        description: 'Encapsulation, inheritance, polymorphism, abstraction, and clean design patterns.',
        verifiedIn: 'Java, C++, Python, PHP Implementations',
      },
      {
        name: 'Database Management Systems (DBMS)',
        category: 'core',
        proficiency: 'Proficient',
        description: 'ACID properties, concurrency control, ER modeling, and relational indexing.',
        verifiedIn: 'Academic Theory & MySQL Schemas',
      },
      {
        name: 'Operating Systems (OS)',
        category: 'core',
        proficiency: 'Proficient',
        description: 'Process scheduling, multi-threading, memory management, and file systems.',
        verifiedIn: 'Core Computer Science Curriculum',
      },
      {
        name: 'Computer Networks',
        category: 'core',
        proficiency: 'Proficient',
        description: 'OSI 7-layer model, TCP/IP protocols, HTTP/HTTPS, DNS, and socket communication.',
        verifiedIn: 'Networking Coursework & Web Services',
      },
    ],
  },
  {
    id: 'security',
    title: 'Security, Blockchain & Cryptography',
    description: 'Cybersecurity hygiene, cryptographic validation, and decentralized ledger integrity',
    skills: [
      {
        name: 'IBM Cyber Security',
        category: 'security',
        proficiency: 'Proficient',
        description: 'Threat modeling, incident response, network defense, and system vulnerability assessment.',
        verifiedIn: 'IBM Cyber Security Certification',
      },
      {
        name: 'SHA-256 Hashing',
        category: 'security',
        proficiency: 'Proficient',
        description: 'Cryptographic block digest generation, data integrity verification, and chunk hashing.',
        verifiedIn: 'Hybrid Blockchain Cloud Storage System',
      },
      {
        name: 'Blockchain Architecture',
        category: 'security',
        proficiency: 'Proficient',
        description: 'Decentralized distributed ledgers, tamper-evident chains, and consensus validation.',
        verifiedIn: 'Hybrid Blockchain Cloud Storage System',
      },
      {
        name: 'JWT Authentication',
        category: 'security',
        proficiency: 'Proficient',
        description: 'Stateless bearer token authorization, payload signing, and secure cookie storage.',
        verifiedIn: 'SupportSphere AI, MERN Authentication System',
      },
    ],
  },
];
