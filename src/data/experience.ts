export interface KeyDeliverable {
  title: string;
  description: string;
}

export interface InternshipExperience {
  id: string;
  company: string;
  role: string;
  location: string;
  workMode: 'Remote' | 'On-site' | 'Hybrid';
  startDate: string;
  endDate: string;
  timeline: string;
  status: 'Completed' | 'Upcoming' | 'Current';
  credentialId?: string;
  certificatePdfUrl?: string;
  certificateName?: string;
  verificationUrl?: string;
  client?: string;
  technologies: string[];
  responsibilities: string[];
  deliverables?: KeyDeliverable[];
}

export const EXPERIENCES: InternshipExperience[] = [
  {
    id: 'peri-technologies',
    company: 'Peri Technologies Pvt Ltd',
    role: 'Software Development Intern',
    location: 'New Delhi, India',
    workMode: 'On-site',
    startDate: '2026-05-19',
    endDate: '2026-08-18',
    timeline: '19 May 2026 – 18 Aug 2026 (3 Months)',
    status: 'Completed',
    certificatePdfUrl: '/certificates/Peri_Technologies_Internship_Certificate.pdf',
    certificateName: 'Peri Technologies Internship Completion Certificate',
    client: 'GoDirect Technologies Inc (Canadian e-commerce grocery company serving Greater Toronto Area)',
    technologies: [
      'PHP',
      'Laravel',
      'React Native',
      'React.js',
      'Python',
      'AWS',
      'REST APIs',
      'MySQL',
      'Git',
    ],
    responsibilities: [
      'Contributed to the engineering and product development teams for GoDirect Technologies Inc, building production-grade e-commerce solutions.',
      'Contributed to the GoDirect mobile application, the Seller & Admin portal, and the backend REST APIs powering mobile and web platforms.',
      'Developed, tested, and deployed full-stack features while following Git-based version control and software development best practices.',
      'Collaborated with engineering teams to enhance backend services, optimize database operations, and deliver scalable, high-quality solutions.',
    ],
    deliverables: [
      {
        title: 'Add Items to a Placed Order',
        description:
          'Engineered a seamless capability allowing customers to add products to an already placed order without creating a secondary order. Automated extra payment merging and refund processing.',
      },
      {
        title: 'Saved Cards for Faster Checkout',
        description:
          'Implemented secure payment card vaulting at checkout, enabling one-click repeat ordering with complete customer management to view or remove saved cards.',
      },
      {
        title: 'Smart Reorder Forecasting',
        description:
          'Built an automated purchasing tool analyzing multi-warehouse stock levels and sales velocity to generate supplier purchase orders with full decision reasoning.',
      },
    ],
  },
  {
    id: 'skillfied-mentor',
    company: 'SkillFied Mentor',
    role: 'MERN Stack Developer Intern',
    location: 'Remote',
    workMode: 'Remote',
    startDate: '2026-01-25',
    endDate: '2026-04-25',
    timeline: '25 Jan 2026 – 25 Apr 2026 (3 Months)',
    status: 'Completed',
    credentialId: '3b41c044-9f11-4fb1-9a98-8c229d0ebf89',
    certificatePdfUrl: '/certificates/SkillFied_Mentor_Internship_Certificate.pdf',
    certificateName: 'SkillFied Mentor Internship Completion Certificate',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git', 'GitHub'],
    responsibilities: [
      'Developed full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js), delivering responsive and scalable solutions.',
      'Designed and implemented RESTful APIs, integrating frontend and backend components to enable seamless data flow and application functionality.',
      'Debugged and optimized application performance, resolved API integration issues, and participated in deployment workflows using modern development practices.',
      'Demonstrated consistent technical execution, collaborative code reviews, and structured version control.',
    ],
  },
  {
    id: 'internpe',
    company: 'InternPe',
    role: 'Web Developer Intern',
    location: 'Jaipur, India',
    workMode: 'On-site',
    startDate: '2024-06-24',
    endDate: '2024-07-21',
    timeline: '24 Jun 2024 – 21 Jul 2024',
    status: 'Completed',
    credentialId: 'IPI#28564',
    certificatePdfUrl: '/certificates/InternPe_Internship_Certificate.jpg',
    certificateName: 'InternPe Internship Completion Certificate',
    verificationUrl: 'https://www.internpe.in',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'Git', 'GitHub'],
    responsibilities: [
      'Developed responsive and user-friendly web pages using HTML, CSS, and JavaScript, implementing client-side form validation to enhance data accuracy and user experience.',
      'Optimized website responsiveness and cross-browser compatibility, ensuring a consistent experience across desktop and mobile devices.',
      'Utilized Git and GitHub for version control, code collaboration, and project management within a collaborative development environment.',
    ],
  },
];
