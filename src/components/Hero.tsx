import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Code,
  Award,
  Sparkles,
  Github,
  Linkedin,
  MessageCircle,
  Database,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import profileImage from '@/assets/profile.jpeg';
import TypingText from '@/components/TypingText';
import { PROFILE, PROFILE_LINKS } from '@/data/profile';

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const roles = [
    'Full Stack Developer',
    'Computer Science Engineer',
    'AI/ML Enthusiast',
    'Software Engineer',
  ];

  const stats = [
    {
      label: 'Academic CGPA',
      value: '7.56 / 10',
      sub: 'Vivekananda Global Univ.',
      icon: GraduationCap,
    },
    {
      label: 'Software Internships',
      value: '3 Organizations',
      sub: 'Peri Tech, SkillFied, InternPe',
      icon: Briefcase,
    },
    {
      label: 'Engineered Systems',
      value: '6+ Projects',
      sub: 'AI/ML, MERN, Cryptography',
      icon: Code,
    },
    {
      label: 'Verified Credentials',
      value: '8+ Certifications',
      sub: 'Duke, UIUC, IBM, NPTEL',
      icon: Award,
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden cyber-grid-bg">
      {/* Ambient Radial Glowing Pools (Matching DevPortfolio Image 2) */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-600/15 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Greeting, Role & Action Pills */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Availability Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-[0_0_15px_rgba(0,229,255,0.2)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABLE FOR ROLES & COLLABORATION</span>
            </motion.div>

            {/* Main Greeting with Cursor Pipe */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-foreground leading-[1.1] mb-4">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 drop-shadow-[0_0_25px_rgba(0,229,255,0.5)]">
                Ankur Sharma
              </span>
              <span className="inline-block w-1 h-[0.9em] ml-2 align-middle bg-cyan-400 animate-pulse shadow-[0_0_10px_#00e5ff]" />
            </h1>

            {/* Dynamic Typing Subtitle */}
            <div className="text-lg sm:text-xl text-cyan-200/90 font-medium mb-4 flex items-center gap-2">
              <span className="text-muted-foreground font-mono">&gt;</span>
              <TypingText texts={roles} className="text-cyan-300 font-semibold" />
            </div>

            {/* Lead Description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mb-8">
              Computer Science Engineer from Vivekananda Global University (<span className="text-cyan-300 font-mono font-medium">ankursharma-20</span>) with hands-on production experience across 3 software
              internships. I craft fast, modern & scalable web applications with clean code, secure
              architectures, and verifiable engineering impact.
            </p>

            {/* Action Buttons (Matching Image 2: View My Work & Download CV) */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-8">
              <Link
                to="/projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.7)] transition-all hover:scale-105"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={PROFILE_LINKS.resume}
                download={PROFILE_LINKS.resumeDownloadName}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full glass-panel hover:border-cyan-400 text-foreground hover:text-cyan-300 font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-sm"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Connectivity Row */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: PROFILE_LINKS.github, label: 'GitHub' },
                { icon: Linkedin, href: PROFILE_LINKS.linkedin, label: 'LinkedIn' },
                { icon: Database, href: PROFILE_LINKS.kaggle, label: 'Kaggle' },
                { icon: MessageCircle, href: PROFILE_LINKS.whatsapp, label: 'WhatsApp' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-cyan-300 hover:border-cyan-400 transition-all hover:scale-110 shadow-sm"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Portrait & Floating Glass Stats Card */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Portrait with Glowing Glass Rim */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 glass-panel border-2 border-cyan-400/40 shadow-[0_0_50px_rgba(0,229,255,0.3)] mb-6">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-500/30">
                <img
                  src={profileImage}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover"
                  onLoad={() => setImageLoaded(true)}
                />
              </div>

              {/* Pulsing Beacon Ring */}
              <div className="absolute inset-0 rounded-full border border-cyan-400/50 animate-ping opacity-25 pointer-events-none" />
            </div>

            {/* Floating Glassmorphic Credentials Matrix (Matching Image 2 Right Stats) */}
            <div className="w-full max-w-md glass-panel p-5 rounded-2xl border border-cyan-500/25 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
              <div className="grid grid-cols-2 gap-3.5">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-3 rounded-xl bg-slate-950/50 border border-cyan-500/15 hover:border-cyan-500/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <s.icon className="w-4 h-4" />
                      <span className="text-[10px] uppercase font-mono text-muted-foreground truncate">
                        {s.label}
                      </span>
                    </div>
                    <div className="text-base sm:text-lg font-display font-bold text-foreground">
                      {s.value}
                    </div>
                    <div className="text-[10px] text-muted-foreground truncate mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
