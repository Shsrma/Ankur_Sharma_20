export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: 'Coursera' | 'IBM Developer Skills Network' | 'NPTEL' | 'Internship';
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  certificatePdfUrl?: string;
  description: string;
  skills: string[];
  iconType: 'ibm' | 'coursera' | 'nptel' | 'internship';
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Internship Milestone' | 'Open Source' | 'Academic & Hackathon';
  timeline: string;
  description: string;
  highlights: string[];
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'peri-tech-internship-cert',
    title: 'Software Development Internship Certificate',
    issuer: 'Peri Technologies Pvt Ltd',
    platform: 'Internship',
    issueDate: 'Nov 11, 2026',
    credentialId: 'CIN: U72900DL2019PTC349869',
    certificatePdfUrl: '/certificates/Peri_Technologies_Internship_Certificate.pdf',
    description:
      'Awarded for engineering full-stack production solutions for GoDirect Technologies Inc (Canadian e-commerce grocery). Built core features: Add Items to Placed Order, Saved Cards Checkout, and Smart Reorder Forecasting with PHP, Laravel, React Native, AWS, and MySQL.',
    skills: ['PHP', 'Laravel', 'React Native', 'AWS', 'RESTful APIs', 'MySQL'],
    iconType: 'internship',
  },
  {
    id: 'skillfied-internship-cert',
    title: 'MERN Stack Development Internship Certificate',
    issuer: 'SkillFied Mentor',
    platform: 'Internship',
    issueDate: 'Apr 25, 2026',
    credentialId: '3b41c044-9f11-4fb1-9a98-8c229d0ebf89',
    certificatePdfUrl: '/certificates/SkillFied_Mentor_Internship_Certificate.pdf',
    description:
      'Certified completion of intensive 3-month full-stack internship. Engineered scalable web applications utilizing the MERN stack (MongoDB, Express.js, React.js, Node.js), implemented RESTful APIs, and resolved performance bottlenecks.',
    skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git'],
    iconType: 'internship',
  },
  {
    id: 'internpe-internship-cert',
    title: 'Web Development Internship Certificate',
    issuer: 'InternPe',
    platform: 'Internship',
    issueDate: 'Jul 21, 2024',
    credentialId: 'IPI#28564',
    verificationUrl: 'https://www.internpe.in',
    certificatePdfUrl: '/certificates/InternPe_Internship_Certificate.jpg',
    description:
      'Certified completion of hands-on web development internship. Developed responsive web pages using HTML, CSS, and JavaScript with client-side form validation and cross-browser optimization.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Git'],
    iconType: 'internship',
  },
  {
    id: 'ibm-cyber-security',
    title: 'IBM Cyber Security (PBEL 2.3)',
    issuer: 'IBM / IBMMooc',
    platform: 'IBM Developer Skills Network',
    issueDate: 'May 2026',
    credentialId: 'PBELCS231IN',
    verificationUrl:
      'https://courses.ibmmooc.skillsnetwork.site/certificates/37489e65c448491c9ca5ef6784b1a1c0',
    certificatePdfUrl: '/certificates/IBM_Cyber_Security_Certificate.pdf',
    description:
      'Comprehensive study of network defense principles, threat vectors, cryptography, and modern enterprise security frameworks.',
    skills: ['Cybersecurity', 'Network Defense', 'Cryptography', 'Threat Intelligence'],
    iconType: 'ibm',
  },
  {
    id: 'duke-data-science-math',
    title: 'Data Science Math Skills',
    issuer: 'Duke University',
    platform: 'Coursera',
    issueDate: 'May 30, 2023',
    credentialId: '37B8LNSFCB2G',
    verificationUrl: 'https://coursera.org/verify/37B8LNSFCB2G',
    certificatePdfUrl: '/certificates/Coursera_Academic_Certificates.pdf',
    description:
      'Authorized by Duke University. Covers core mathematical foundations essential for machine learning algorithms: set theory, probability theory, linear algebra, and rate of change calculus.',
    skills: ['Probability', 'Set Theory', 'Calculus', 'Linear Algebra'],
    iconType: 'coursera',
  },
  {
    id: 'uiuc-data-visualization',
    title: 'Data Visualization',
    issuer: 'University of Illinois at Urbana-Champaign',
    platform: 'Coursera',
    issueDate: 'Oct 23, 2023',
    credentialId: 'EVQWFZ76B5NB',
    verificationUrl: 'https://coursera.org/verify/EVQWFZ76B5NB',
    certificatePdfUrl: '/certificates/Coursera_Academic_Certificates.pdf',
    description:
      'Authorized by UIUC Department of Computer Science. Instructed by Prof. John C. Hart on human visual perception, multidimensional data mapping, and accurate graphical communication.',
    skills: ['Visual Perception', 'Information Design', 'Chart Design', 'Scientific Visualization'],
    iconType: 'coursera',
  },
  {
    id: 'ibm-intro-data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'IBM',
    platform: 'Coursera',
    issueDate: 'Nov 27, 2023',
    credentialId: 'PFWPBS4274YK',
    verificationUrl: 'https://coursera.org/verify/PFWPBS4274YK',
    certificatePdfUrl: '/certificates/Coursera_Academic_Certificates.pdf',
    description:
      'Authorized by IBM Skills Network. Covers data ecosystem foundations, ETL pipelines, statistical querying, big data repositories, and foundational predictive modeling workflows.',
    skills: ['Data Ecosystem', 'ETL Pipelines', 'Statistical Analysis', 'Predictive Modeling'],
    iconType: 'coursera',
  },
  {
    id: 'ibm-excel-basics',
    title: 'Excel Basics for Data Analysis',
    issuer: 'IBM',
    platform: 'Coursera',
    issueDate: 'Nov 27, 2023',
    credentialId: '9CPN4R66KVSG',
    verificationUrl: 'https://coursera.org/verify/9CPN4R66KVSG',
    certificatePdfUrl: '/certificates/Coursera_Academic_Certificates.pdf',
    description:
      'Authorized by IBM. Practical training on spreadsheet wrangling, formula composition, data cleaning, lookup mechanisms, and automated validation in analytical workflows.',
    skills: ['Excel Data Analysis', 'Data Cleaning', 'Spreadsheets', 'Formulas'],
    iconType: 'coursera',
  },
  {
    id: 'ibm-data-visualization-dashboards',
    title: 'Data Visualization and Dashboards with Excel and Cognos',
    issuer: 'IBM',
    platform: 'Coursera',
    issueDate: 'Nov 27, 2023',
    credentialId: 'TEMWUAJ378ZY',
    verificationUrl: 'https://coursera.org/verify/TEMWUAJ378ZY',
    certificatePdfUrl: '/certificates/Coursera_Academic_Certificates.pdf',
    description:
      'Authorized by IBM. Designing interactive executive business dashboards, KPI scorecards, and cross-functional reporting views utilizing Excel and IBM Cognos Analytics.',
    skills: ['Cognos Analytics', 'Executive Dashboards', 'Interactive Reporting', 'KPI Metrics'],
    iconType: 'coursera',
  },
  {
    id: 'nptel-business-fundamentals',
    title: 'Business Fundamentals for Entrepreneurs',
    issuer: 'NPTEL',
    platform: 'NPTEL',
    issueDate: '2024',
    verificationUrl: 'https://nptel.ac.in/',
    description:
      'Study of strategic product development, operational execution, and business fundamentals for technological initiatives.',
    skills: ['Operations Management', 'Business Strategy', 'Entrepreneurship'],
    iconType: 'nptel',
  },
  {
    id: 'nptel-management-information-system',
    title: 'Management Information System',
    issuer: 'NPTEL',
    platform: 'NPTEL',
    issueDate: '2024',
    verificationUrl: 'https://nptel.ac.in/',
    description:
      'Covers organizational information flow architectures, database design for enterprise decision support, IT governance, and system life cycle planning.',
    skills: ['Enterprise Systems', 'Database Architecture', 'IT Governance'],
    iconType: 'nptel',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'three-internships-completed',
    title: 'Completed 3 Software Engineering Internships',
    category: 'Internship Milestone',
    timeline: '2024 – 2026',
    description:
      'Successfully completed three professional internships covering Full Stack Web Development (MERN), Software Engineering (PHP/Laravel/React Native), and Web Development with live production deliverables.',
    highlights: [
      'Peri Technologies Pvt Ltd: Production grocery e-commerce app (GoDirect Technologies Inc).',
      'SkillFied Mentor: Full-stack MERN development & REST API architectures.',
      'InternPe: Responsive frontend web engineering & client validation.',
    ],
  },
  {
    id: 'six-plus-projects',
    title: 'Engineered 6+ Systems in AI/ML, MERN & Cloud',
    category: 'Open Source',
    timeline: '2024 – 2026',
    description:
      'Authored and deployed over 6 complex software projects spanning Natural Language Processing (SupportSphere AI), cryptographic hybrid blockchain storage, ML fraud detection, and real-time WebSockets.',
    highlights: [
      'SupportSphere AI: NLP automated conversational query resolution.',
      'Hybrid Blockchain Storage: Tamper-proof SHA-256 cloud verification.',
      'Credit Card Fraud Detection: Anomaly classification with 94% precision.',
    ],
  },
  {
    id: 'industry-certifications-earned',
    title: 'Earned 8+ Industry & Academic Certifications',
    category: 'Academic & Hackathon',
    timeline: '2023 – 2026',
    description:
      'Verified certifications across Cybersecurity, Machine Learning Mathematics, Data Analytics, and Information Systems from Duke University, UIUC, IBM, and NPTEL.',
    highlights: [
      'Duke University: Data Science Math Skills (Credential: 37B8LNSFCB2G).',
      'UIUC: Data Visualization (Credential: EVQWFZ76B5NB).',
      'IBM: 4 credentials in Cybersecurity, Cognos Dashboards, Data Analytics, and Excel.',
    ],
  },
];
