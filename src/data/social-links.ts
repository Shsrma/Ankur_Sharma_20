import type { LucideIcon } from 'lucide-react';
import {
  Camera,
  Gamepad2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROFILE, PROFILE_LINKS } from './profile';

export type SocialLinkConfig = {
  icon: LucideIcon;
  label: string;
  url: string;
  color: string;
};

export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    url: PROFILE_LINKS.linkedin,
    color: 'hsl(210, 100%, 50%)',
  },
  {
    icon: Github,
    label: 'GitHub',
    url: PROFILE_LINKS.github,
    color: 'hsl(0, 0%, 70%)',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    url: PROFILE_LINKS.whatsapp,
    color: 'hsl(140, 70%, 50%)',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    url: PROFILE_LINKS.instagram,
    color: 'hsl(330, 100%, 60%)',
  },
  {
    icon: Camera,
    label: 'Snapchat',
    url: 'https://www.snapchat.com',
    color: 'hsl(55, 100%, 50%)',
  },
  {
    icon: Gamepad2,
    label: 'Discord',
    url: PROFILE_LINKS.discord,
    color: 'hsl(235, 85%, 65%)',
  },
];

export const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: PROFILE.contact.primaryEmail,
    href: `mailto:${PROFILE.contact.primaryEmail}`,
    color: 'hsl(0, 100%, 65%)',
  },
  {
    icon: Mail,
    label: 'Alternate Email',
    value: PROFILE.contact.alternateEmail,
    href: `mailto:${PROFILE.contact.alternateEmail}`,
    color: 'hsl(210, 100%, 50%)',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: 'Hidden by request',
    href: PROFILE_LINKS.whatsapp,
    color: 'hsl(var(--glow-cyan))',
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
  { label: 'Projects', href: '/projects' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Contact', href: '/contact' },
];

export const PORTFOLIO_META = {
  title: 'Ankur Sharma - Full Stack Developer & Cybersecurity Enthusiast',
  description: 'Personal portfolio showcasing projects, skills, and certifications',
  author: PROFILE.fullName,
  github: PROFILE_LINKS.github,
  linkedin: PROFILE_LINKS.linkedin,
};
