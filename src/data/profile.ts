export const PROFILE = {
  fullName: 'Ankur Sharma',
  headline:
    'Computer Science Engineer | Software Developer | Full Stack Developer | AI/ML Enthusiast',
  location: 'Rajasthan, India',
  portfolioUrl: 'https://ankursharma-20.netlify.app/',
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    university: 'Vivekananda Global University',
    graduationYear: '2026',
    cgpa: '7.56/10',
  },
  contact: {
    primaryEmail: 'ankurbpradhan@gmail.com',
    alternateEmail: 'ankurbpradhan@outlook.com',
    phoneHidden: true,
    preferredContact: 'Email',
  },
  profiles: {
    github: {
      username: 'Shsrma',
      url: 'https://github.com/Shsrma',
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/ankur-s-52686427b',
    },
    kaggle: {
      username: 'ankur20sharma',
      url: 'https://www.kaggle.com/ankur20sharma',
    },
    instagram: {
      username: '@ankur__sharmaaa',
      url: 'https://www.instagram.com/ankur__sharmaaa/',
    },
    discord: {
      username: 'ankursharma_04180',
      url: 'https://discord.com',
    },
    whatsapp: {
      phoneNumber: '919414407192',
      url: 'https://wa.me/919414407192',
    },
    naukri: {
      url: 'https://www.naukri.com/mnjuser/profile?id=&altresid',
    },
  },
  profileConsent: {
    autoSyncGitHubMetadata: true,
    requireApprovalForSensitiveProfileChanges: true,
    keepPhoneHiddenPublicly: true,
    useDarkModeByDefault: true,
  },
} as const;

export const PROFILE_LINKS = {
  github: PROFILE.profiles.github.url,
  linkedin: PROFILE.profiles.linkedin.url,
  kaggle: PROFILE.profiles.kaggle.url,
  instagram: PROFILE.profiles.instagram.url,
  discord: PROFILE.profiles.discord.url,
  whatsapp: PROFILE.profiles.whatsapp.url,
  email: PROFILE.contact.primaryEmail,
  emailAlt: PROFILE.contact.alternateEmail,
  githubUser: PROFILE.profiles.github.username,
  kaggleUser: PROFILE.profiles.kaggle.username,
  discordUser: PROFILE.profiles.discord.username,
};
