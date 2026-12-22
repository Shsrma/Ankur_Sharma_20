export interface EducationInfo {
  degree: string;
  field?: string;
  institution: string;
  location: string;
  timeline: string;
  graduationYear: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  highlights?: string[];
}

export interface ProfileData {
  fullName: string;
  title: string;
  headline: string;
  summary: string;
  location: string;
  portfolioUrl: string;
  resumeUrl: string;
  resumeDownloadName: string;
  education: EducationInfo[];
  contact: {
    primaryEmail: string;
    alternateEmail: string;
    phoneNumberRaw: string;
    phoneDisplay: string;
    phoneHidden: boolean;
    whatsappUrl: string;
    location: string;
    preferredContact: string;
  };
  profiles: {
    github: {
      username: string;
      url: string;
    };
    linkedin: {
      username: string;
      url: string;
    };
    kaggle: {
      username: string;
      url: string;
    };
    instagram: {
      username: string;
      url: string;
    };
    discord: {
      username: string;
      url: string;
    };
    naukri: {
      url: string;
      status: 'pending' | 'verified';
    };
  };
  preferences: {
    defaultTheme: 'dark' | 'light';
    autoSyncGitHubMetadata: boolean;
    requireApprovalForSensitiveChanges: boolean;
    keepPhoneHiddenPublicly: boolean;
    emailContactOnly: boolean;
  };
}

export const PROFILE: ProfileData = {
  fullName: 'Ankur Sharma',
  title: 'Computer Science Engineer',
  headline:
    'Computer Science Engineer | AI/ML | Python | Software Development',
  summary:
    'Computer Science Engineering graduate of Vivekananda Global University (B.Tech CSE, 2022–2026, CGPA: 7.56/10) with practical industry experience across 3 software engineering internships. Skilled in AI/Machine Learning, Python, MERN Stack (React, Node.js), and secure backend systems with a focus on real-world engineering impact.',
  location: 'Rajasthan, India',
  portfolioUrl: 'https://ankursharma-20.netlify.app/',
  resumeUrl: '/Ankur_Sharma_Resume.pdf',
  resumeDownloadName: 'Ankur_Sharma_Resume.pdf',
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      field: 'Computer Science',
      institution: 'Vivekananda Global University',
      location: 'Jaipur, Rajasthan',
      timeline: '2022 – 2026',
      graduationYear: '2026',
      grade: '7.56 / 10',
      gradeType: 'CGPA',
      highlights: [
        'Core focus on Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and OOPs.',
        'Active participant in coding hackathons (Hackathon 2.0 & Hackathon 3.0).',
        'Built full-stack software and machine learning systems.',
      ],
    },
    {
      degree: 'Senior Secondary (12th Science)',
      field: 'Science & Mathematics',
      institution: 'Board of Secondary Education, Rajasthan (RBSE)',
      location: 'Rajasthan, India',
      timeline: '2021',
      graduationYear: '2021',
      grade: '85.5%',
      gradeType: 'Percentage',
      highlights: ['Strong academic foundation in Mathematics and Physics.'],
    },
  ],
  contact: {
    primaryEmail: 'ankurbpradhan@gmail.com',
    alternateEmail: 'ankurbpradhan@outlook.com',
    phoneNumberRaw: '+919414407192',
    phoneDisplay: 'Available via WhatsApp',
    phoneHidden: true,
    whatsappUrl:
      'https://wa.me/919414407192?text=Hello%20Ankur,%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect!',
    location: 'Rajasthan, India',
    preferredContact: 'Email / WhatsApp',
  },
  profiles: {
    github: {
      username: 'Shsrma',
      url: 'https://github.com/Shsrma',
    },
    linkedin: {
      username: 'ankur-s-52686427b',
      url: 'https://www.linkedin.com/in/ankur-s-52686427b',
    },
    kaggle: {
      username: 'ankur20sharma',
      url: 'https://www.kaggle.com/ankur20sharma',
    },
    instagram: {
      username: 'ankur__sharmaaa',
      url: 'https://www.instagram.com/ankur__sharmaaa/',
    },
    discord: {
      username: 'ankursharma_04180',
      url: 'https://discord.com',
    },
    naukri: {
      url: 'https://www.naukri.com/mnjuser/profile?id=&altresid',
      status: 'pending',
    },
  },
  preferences: {
    defaultTheme: 'dark',
    autoSyncGitHubMetadata: true,
    requireApprovalForSensitiveChanges: true,
    keepPhoneHiddenPublicly: true,
    emailContactOnly: true,
  },
};

export const PROFILE_LINKS = {
  github: PROFILE.profiles.github.url,
  linkedin: PROFILE.profiles.linkedin.url,
  kaggle: PROFILE.profiles.kaggle.url,
  instagram: PROFILE.profiles.instagram.url,
  discord: PROFILE.profiles.discord.url,
  whatsapp: PROFILE.contact.whatsappUrl,
  email: PROFILE.contact.primaryEmail,
  emailAlt: PROFILE.contact.alternateEmail,
  githubUser: PROFILE.profiles.github.username,
  kaggleUser: PROFILE.profiles.kaggle.username,
  discordUser: PROFILE.profiles.discord.username,
  resume: PROFILE.resumeUrl,
  resumeDownloadName: PROFILE.resumeDownloadName,
};

export const CONTACT_EMAILS = [
  { label: 'Primary email', address: PROFILE.contact.primaryEmail },
  { label: 'Secondary email', address: PROFILE.contact.alternateEmail },
] as const;
