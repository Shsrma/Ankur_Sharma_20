import type { LucideIcon } from 'lucide-react';
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Database,
  Gamepad2,
} from 'lucide-react';
import { PROFILE, PROFILE_LINKS } from './profile';

export type SocialLinkConfig = {
  icon: LucideIcon;
  label: string;
  url: string;
  color: string;
  isExternal: boolean;
};

export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    url: PROFILE_LINKS.linkedin,
    color: 'hsl(210, 100%, 50%)',
    isExternal: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    url: PROFILE_LINKS.github,
    color: 'hsl(0, 0%, 75%)',
    isExternal: true,
  },
  {
    icon: Database,
    label: 'Kaggle',
    url: PROFILE_LINKS.kaggle,
    color: 'hsl(190, 95%, 45%)',
    isExternal: true,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    url: PROFILE_LINKS.whatsapp,
    color: 'hsl(140, 70%, 50%)',
    isExternal: true,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    url: PROFILE_LINKS.instagram,
    color: 'hsl(330, 100%, 60%)',
    isExternal: true,
  },
  {
    icon: Gamepad2,
    label: 'Discord',
    url: PROFILE_LINKS.discord,
    color: 'hsl(235, 85%, 65%)',
    isExternal: true,
  },
];

export const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Primary Email (Gmail)',
    value: PROFILE.contact.primaryEmail,
    href: `mailto:${PROFILE.contact.primaryEmail}?subject=${encodeURIComponent(
      '[Inquiry] Software Engineering Opportunity'
    )}`,
    color: 'hsl(0, 100%, 65%)',
  },
  {
    icon: Mail,
    label: 'Alternate Email (Outlook)',
    value: PROFILE.contact.alternateEmail,
    href: `mailto:${PROFILE.contact.alternateEmail}?subject=${encodeURIComponent(
      '[Inquiry] Full Stack / AI Project Discussion'
    )}`,
    color: 'hsl(210, 100%, 50%)',
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: 'Message via WhatsApp',
    href: PROFILE_LINKS.whatsapp,
    color: 'hsl(140, 70%, 50%)',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: PROFILE.location,
    href: '#',
    color: 'hsl(var(--glow-violet))',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Education', href: '/education' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'GitHub Activity', href: '/activity' },
  { label: 'Contact', href: '/contact' },
];

export const PORTFOLIO_META = {
  title: 'Ankur Sharma | Computer Science Engineer & Full Stack Developer',
  description:
    'Professional portfolio of Ankur Sharma — Computer Science Engineering graduate specializing in Full Stack Web Development (MERN), AI/ML, and secure backend systems.',
  author: PROFILE.fullName,
  github: PROFILE_LINKS.github,
  linkedin: PROFILE_LINKS.linkedin,
};
