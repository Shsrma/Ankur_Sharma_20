import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Brain,
  Code2,
  Database,
  Cloud,
  Server,
  Layers,
  Wrench,
  Sparkles,
  Zap,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Radio,
  Sliders,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export interface EcosystemDomain {
  id: string;
  name: string;
  tag: string;
  side: 'left' | 'right';
  icon: React.ElementType;
  color: string;
  glowColor: string;
  proficiency: number;
  level: string;
  summary: string;
  keyTechs: string[];
  projects: string[];
  metrics: string;
}

export const ECOSYSTEM_DOMAINS: EcosystemDomain[] = [
  // Left Column (3 Domains matching reference image)
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    tag: 'INTELLIGENCE CORE',
    side: 'left',
    icon: Brain,
    color: '#00e5ff',
    glowColor: 'rgba(0, 229, 255, 0.85)',
    proficiency: 92,
    level: 'Advanced',
    summary:
      'Predictive ML pipelines, classification ensembles, SMOTE balancing, feature engineering, and neural architectures.',
    keyTechs: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'SMOTE', 'Matplotlib'],
    projects: ['SupportSphere AI', 'Credit Card Fraud Detection', 'Disease Prediction System'],
    metrics: '95%+ ROC-AUC on imbalanced datasets, automated model evaluation',
  },
  {
    id: 'fullstack',
    name: 'Full Stack Engineering',
    tag: 'REACTIVE INTERFACES',
    side: 'left',
    icon: Code2,
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.85)',
    proficiency: 90,
    level: 'Advanced',
    summary:
      'Component-driven frontend architecture, responsive cyber-glassmorphism layouts, custom hooks, and reactive UI state.',
    keyTechs: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    projects: ['Smart Portfolio 2.0', 'SkillFied Mentor Portal', 'E-Commerce Storefronts'],
    metrics: '100% mobile-fluid responsiveness, zero TypeScript errors in production',
  },
  {
    id: 'databases',
    name: 'Database Architecture',
    tag: 'PERSISTENCE SYSTEMS',
    side: 'left',
    icon: Database,
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    proficiency: 85,
    level: 'Proficient',
    summary:
      'Relational 3NF normalization, optimized query indexing, foreign key constraints, and MongoDB document aggregations.',
    keyTechs: ['MySQL', 'MongoDB', 'PostgreSQL', 'Mongoose ODM', 'Relational Schemas'],
    projects: ['Peri Technologies (Order Tables)', 'Real-Time Chat App', 'SkillFied Mentor'],
    metrics: 'Sub-50ms query index performance, robust transactional integrity',
  },

  // Right Column (4 Domains matching reference image)
  {
    id: 'backend',
    name: 'Enterprise Backend & MVC',
    tag: 'MICROSERVICES & APIS',
    side: 'right',
    icon: Layers,
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    proficiency: 86,
    level: 'Proficient',
    summary:
      'RESTful API architecture, MVC design patterns, JWT stateless authentication, order merging, and credit card vaulting APIs.',
    keyTechs: ['Node.js', 'Express', 'PHP', 'Laravel', 'RESTful APIs', 'JWT Auth'],
    projects: ['Peri Technologies (GoDirect Inc Canada)', 'Chat Backend', 'Authentication Service'],
    metrics: 'Production order consolidation APIs for Canadian grocery client',
  },
  {
    id: 'cloud',
    name: 'Cloud, DevOps & Tools',
    tag: 'DEPLOYMENT INFRA',
    side: 'right',
    icon: Cloud,
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    proficiency: 82,
    level: 'Proficient',
    summary:
      'Cloud storage orchestration, automated continuous deployment pipelines, Git collaborative branch workflows, and Linux bash.',
    keyTechs: ['AWS (S3, EC2)', 'Git', 'GitHub', 'Linux Bash', 'Netlify', 'Vite'],
    projects: ['Production CI/CD Pipelines', 'GoDirect Cloud Storage', 'Automated Deploys'],
    metrics: 'Zero-downtime static builds, automated Git merge checks',
  },
  {
    id: 'core-cs',
    name: 'Core Computer Science',
    tag: 'ALGORITHMS & OOP',
    side: 'right',
    icon: Cpu,
    color: '#6366f1',
    glowColor: 'rgba(99, 102, 241, 0.85)',
    proficiency: 85,
    level: 'Proficient',
    summary:
      'Data Structures & Algorithms, Object-Oriented Analysis & Design, Operating Systems, and space/time algorithmic optimization.',
    keyTechs: ['C++', 'Java', 'OOP Design', 'DSA', 'Algorithm Analysis'],
    projects: ['VGU Academic Engineering (CGPA 7.56/10)', 'Algorithm Benchmarks'],
    metrics: 'Strict O(n log n) and O(1) runtime constraints in core routines',
  },
  {
    id: 'security',
    name: 'Security & Cryptography',
    tag: 'CRYPTOGRAPHIC TRUST',
    side: 'right',
    icon: ShieldCheck,
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.85)',
    proficiency: 82,
    level: 'Proficient',
    summary:
      'Cryptographic SHA-256 block hashing, decentralized blockchain validation, data immutability, and enterprise cybersecurity hygiene.',
    keyTechs: ['SHA-256 Hashing', 'Blockchain', 'Hybrid Encryption', 'JWT Tokens', 'Cyber Security'],
    projects: ['Hybrid Blockchain Cloud Storage System', 'IBM Cyber Security Certification'],
    metrics: 'Tamper-proof file chunk validation, verified IBM credential',
  },
];

// Helper to generate mathematically precise SVG mechanical gear teeth
function generateGearPath(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  teeth: number
): string {
  const points: string[] = [];
  const angleStep = (2 * Math.PI) / teeth;
  const toothWidth = angleStep * 0.28;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * angleStep;
    const a1 = a0 + toothWidth * 0.4;
    const a2 = a0 + toothWidth * 1.6;
    const a3 = a0 + angleStep * 0.7;

    const x0 = cx + Math.cos(a0) * innerRadius;
    const y0 = cy + Math.sin(a0) * innerRadius;
    const x1 = cx + Math.cos(a1) * outerRadius;
    const y1 = cy + Math.sin(a1) * outerRadius;
    const x2 = cx + Math.cos(a2) * outerRadius;
    const y2 = cy + Math.sin(a2) * outerRadius;
    const x3 = cx + Math.cos(a3) * innerRadius;
    const y3 = cy + Math.sin(a3) * innerRadius;

    if (i === 0) {
      points.push(`M ${x0.toFixed(1)} ${y0.toFixed(1)}`);
    } else {
      points.push(`L ${x0.toFixed(1)} ${y0.toFixed(1)}`);
    }
    points.push(`L ${x1.toFixed(1)} ${y1.toFixed(1)}`);
    points.push(`L ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    points.push(`L ${x3.toFixed(1)} ${y3.toFixed(1)}`);
  }
  points.push('Z');
  return points.join(' ');
}

interface OrbitalTechStackProps {
  onBack?: () => void;
  showBackButton?: boolean;
}

const OrbitalTechStack: React.FC<OrbitalTechStackProps> = ({ onBack, showBackButton = true }) => {
  const navigate = useNavigate();
  const [activeDomain, setActiveDomain] = useState<EcosystemDomain | null>(null);
  const [hoveredDomain, setHoveredDomain] = useState<EcosystemDomain | null>(null);
  const [displayMode, setDisplayMode] = useState<'ecosystem' | 'orbital' | 'matrix'>('ecosystem');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [rotation, setRotation] = useState<number>(0);

  // Smooth gear & orbital rotation ticker
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.45) % 360);
    }, 35);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle back button click
  const handleBack = () => {
    if (activeDomain !== null) {
      // Step 1: If inspecting a domain, return to full ecosystem overview
      setActiveDomain(null);
    } else if (onBack) {
      // Step 2: Use provided callback
      onBack();
    } else {
      // Step 3: Navigate back in browser history, fallback to home
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
    }
  };

  const currentHighlight = hoveredDomain || activeDomain || ECOSYSTEM_DOMAINS[0];

  // Gear dimensions for the center reactor (Matching Image media_1794767562927_b9a6c6b0.jpg)
  const cx = 200;
  const cy = 200;
  // Center main gear
  const mainGearPath = generateGearPath(cx, cy, 54, 43, 12);
  // Satellite gear 1 (Top-Right, meshed at angle -40deg)
  const sat1X = cx + Math.cos((-40 * Math.PI) / 180) * 78;
  const sat1Y = cy + Math.sin((-40 * Math.PI) / 180) * 78;
  const sat1GearPath = generateGearPath(sat1X, sat1Y, 30, 23, 8);
  // Satellite gear 2 (Bottom-Left, meshed at angle 145deg)
  const sat2X = cx + Math.cos((145 * Math.PI) / 180) * 76;
  const sat2Y = cy + Math.sin((145 * Math.PI) / 180) * 76;
  const sat2GearPath = generateGearPath(sat2X, sat2Y, 26, 20, 7);
  // Satellite gear 3 (Bottom-Right, meshed at angle 45deg)
  const sat3X = cx + Math.cos((45 * Math.PI) / 180) * 73;
  const sat3Y = cy + Math.sin((45 * Math.PI) / 180) * 73;
  const sat3GearPath = generateGearPath(sat3X, sat3Y, 22, 17, 6);

  // Concentric radar tick marks
  const radarTicks = Array.from({ length: 48 }, (_, i) => {
    const angle = (i * 360) / 48;
    const rad = (angle * Math.PI) / 180;
    const isMajor = i % 4 === 0;
    const rInner = isMajor ? 114 : 118;
    const rOuter = 124;
    return {
      x1: cx + Math.cos(rad) * rInner,
      y1: cy + Math.sin(rad) * rInner,
      x2: cx + Math.cos(rad) * rOuter,
      y2: cy + Math.sin(rad) * rOuter,
      isMajor,
    };
  });

  // Circular equalizer frequency audio bars
  const equalizerBars = Array.from({ length: 36 }, (_, i) => {
    const angle = (i * 360) / 36;
    const rad = (angle * Math.PI) / 180;
    const barHeight = 4 + Math.sin(i * 1.5 + (rotation * Math.PI) / 90) * 10 + 6;
    const rStart = 138;
    const rEnd = rStart + Math.max(3, barHeight);
    return {
      x1: cx + Math.cos(rad) * rStart,
      y1: cy + Math.sin(rad) * rStart,
      x2: cx + Math.cos(rad) * rEnd,
      y2: cy + Math.sin(rad) * rEnd,
    };
  });

  // Trigonometric coordinates for 3D orbital mode
  const getOrbitalCoordinates = (index: number, total: number, radiusX = 220, radiusY = 85) => {
    const angleInDeg = (index / total) * 360 + rotation;
    const angleInRad = (angleInDeg * Math.PI) / 180;
    const x = Math.cos(angleInRad) * radiusX;
    const y = Math.sin(angleInRad) * radiusY;
    const z = Math.sin(angleInRad);
    return { x, y, z, angleInDeg };
  };

  const leftDomains = ECOSYSTEM_DOMAINS.filter((d) => d.side === 'left');
  const rightDomains = ECOSYSTEM_DOMAINS.filter((d) => d.side === 'right');

  return (
    <div
      id="tech-arsenal-hub"
      className="w-full glass-panel p-5 sm:p-8 md:p-10 rounded-3xl border border-cyan-500/35 relative overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.65)]"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(10, 25, 55, 0.9) 0%, rgba(3, 8, 20, 0.98) 100%)',
      }}
    >
      {/* Sci-Fi HUD Corner Brackets */}
      <div className="hud-bracket absolute inset-0 pointer-events-none rounded-3xl" />

      {/* Ambient Pulsing Glow Behind Center Reactor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none" />

      {/* TOP HEADER & CONTROLLER (Matching Image media_1794767562927_b9a6c6b0.jpg) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-cyan-500/25 relative z-20">
        {/* Top-Left: Sci-Fi Back Button */}
        <div className="flex items-center gap-3">
          {showBackButton && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Back on Tech Arsenal"
              className="group px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-cyan-500/40 hover:border-cyan-300 text-cyan-300 hover:text-white flex items-center gap-2 text-xs font-mono transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] active:scale-95"
              title={activeDomain ? 'Back to All Ecosystems' : 'Return to Previous Screen'}
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-1 transition-transform" />
              <span className="font-bold tracking-wider">
                {activeDomain ? 'BACK TO ARSENAL' : 'BACK'}
              </span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-[10px] font-mono text-cyan-400">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>[ SYSTEM: ACTIVE ]</span>
          </div>
        </div>

        {/* Top-Center: Futuristic Trapezoid Header Crest (Matching "七大产业生态圈" styling) */}
        <div className="relative text-center">
          <div
            className="inline-flex items-center justify-center px-6 sm:px-8 py-1.5 rounded-md relative text-foreground font-display font-black text-sm sm:text-base md:text-lg tracking-wider uppercase border border-cyan-400/50 shadow-[0_0_20px_rgba(0,229,255,0.35)]"
            style={{
              background:
                'linear-gradient(180deg, rgba(14, 165, 233, 0.25) 0%, rgba(2, 6, 23, 0.85) 100%)',
              clipPath:
                'polygon(12px 0%, calc(100% - 12px) 0%, 100% 100%, 0% 100%)',
            }}
          >
            <div className="flex items-center gap-2 text-cyan-300">
              <Zap className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_8px_#00e5ff]" />
              <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">
                CORE TECH ARSENAL ECOSYSTEM
              </span>
              <Zap className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_8px_#00e5ff]" />
            </div>
          </div>
          <div className="text-[10px] font-mono text-cyan-400/80 tracking-widest mt-1">
            SEVEN CORE TECHNICAL PILLARS // VERIFIED PRODUCTION FOOTPRINT
          </div>
        </div>

        {/* Top-Right: View Mode Selector & Play/Pause */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="p-1 rounded-xl bg-slate-950/80 border border-cyan-500/30 flex items-center text-xs font-mono">
            <button
              type="button"
              onClick={() => setDisplayMode('ecosystem')}
              className={`px-3 py-1 rounded-lg transition-all ${
                displayMode === 'ecosystem'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,229,255,0.5)]'
                  : 'text-muted-foreground hover:text-white'
              }`}
            >
              REACTOR
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('orbital')}
              className={`px-3 py-1 rounded-lg transition-all ${
                displayMode === 'orbital'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,229,255,0.5)]'
                  : 'text-muted-foreground hover:text-white'
              }`}
            >
              3D ORBIT
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('matrix')}
              className={`px-3 py-1 rounded-lg transition-all ${
                displayMode === 'matrix'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-[0_0_12px_rgba(0,229,255,0.5)]'
                  : 'text-muted-foreground hover:text-white'
              }`}
            >
              MATRIX
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-cyan-300 hover:text-white transition-colors"
            title={isPlaying ? 'Pause Rotation' : 'Resume Rotation'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODE 1: ECOSYSTEM GEAR REACTOR (Matching Image media_1794767562927_b9a6c6b0.jpg) */}
      {/* ========================================================================= */}
      {displayMode === 'ecosystem' && (
        <div className="relative min-h-[520px] lg:min-h-[580px] flex flex-col justify-between select-none">
          {/* Main 3-Column Layout: Left Capsules (3) | Central Mechanical Gear Reactor | Right Capsules (4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            {/* LEFT COLUMN: 3 Elongated Horizontal Capsules */}
            <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-6 justify-center order-2 lg:order-1">
              {leftDomains.map((domain) => {
                const isSelected = activeDomain?.id === domain.id;
                const isHovered = hoveredDomain?.id === domain.id;
                const Icon = domain.icon;

                return (
                  <motion.div
                    key={domain.id}
                    className="relative cursor-pointer"
                    onMouseEnter={() => setHoveredDomain(domain)}
                    onMouseLeave={() => setHoveredDomain(null)}
                    onClick={() =>
                      setActiveDomain(isSelected ? null : domain)
                    }
                    whileHover={{ x: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Elongated Capsule Card */}
                    <div
                      className={`p-3.5 sm:p-4 rounded-2xl flex items-center gap-3.5 backdrop-blur-xl border transition-all duration-300 relative overflow-hidden ${
                        isSelected || isHovered
                          ? 'bg-slate-900/95 border-cyan-400 shadow-[0_0_30px_rgba(0,229,255,0.45)]'
                          : 'bg-slate-950/80 border-cyan-500/25 hover:border-cyan-400/60'
                      }`}
                      style={{
                        background:
                          isSelected || isHovered
                            ? 'linear-gradient(90deg, rgba(14, 165, 233, 0.25) 0%, rgba(2, 6, 23, 0.95) 100%)'
                            : 'linear-gradient(90deg, rgba(8, 20, 48, 0.75) 0%, rgba(2, 6, 23, 0.9) 100%)',
                      }}
                    >
                      {/* Left glowing neon border bar */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300"
                        style={{
                          backgroundColor: domain.color,
                          boxShadow: `0 0 12px ${domain.glowColor}`,
                        }}
                      />

                      {/* Circular Glowing Icon Badge */}
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300"
                        style={{
                          borderColor: domain.color,
                          background: `radial-gradient(circle, ${domain.color}35 0%, transparent 80%)`,
                          color: domain.color,
                          boxShadow: isSelected || isHovered ? `0 0 18px ${domain.glowColor}` : 'none',
                        }}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9px] font-mono text-cyan-400 tracking-wider">
                            {domain.tag}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 font-bold">
                            {domain.proficiency}%
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-foreground truncate">
                          {domain.name}
                        </h4>
                        <p className="text-[11px] font-mono text-muted-foreground truncate">
                          {domain.keyTechs.slice(0, 3).join(' • ')}
                        </p>
                      </div>

                      {/* Selection Indicator Ring */}
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 animate-pulse" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CENTER: Concentric Mechanical Gear Reactor (Exact reproduction of uploaded image) */}
            <div className="lg:col-span-4 flex items-center justify-center order-1 lg:order-2 my-4 lg:my-0">
              <div className="relative w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
                {/* SVG Radial Mechanical Gears & Concentric HUD Rings */}
                <svg
                  className="w-full h-full"
                  viewBox="0 0 400 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id="reactorGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
                      <stop offset="60%" stopColor="#0284c7" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="gearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00e5ff" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                    <linearGradient id="satGearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>

                  {/* Outer Concentric Circuit Aura */}
                  <circle cx={cx} cy={cy} r="185" fill="url(#reactorGlow)" />

                  {/* Layer 1: Outermost dashed track */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="175"
                    stroke="rgba(0, 229, 255, 0.25)"
                    strokeWidth="1.2"
                    strokeDasharray="16 8 4 8"
                    transform={`rotate(${-rotation * 0.4}, ${cx}, ${cy})`}
                  />

                  {/* Layer 2: Equalizer Frequency Audio Bars (Image perimeter) */}
                  <g className="transition-opacity duration-300">
                    {equalizerBars.map((bar, i) => (
                      <line
                        key={`eq-${i}`}
                        x1={bar.x1}
                        y1={bar.y1}
                        x2={bar.x2}
                        y2={bar.y2}
                        stroke={
                          i % 3 === 0
                            ? '#00e5ff'
                            : i % 2 === 0
                            ? 'rgba(56, 189, 248, 0.8)'
                            : 'rgba(2, 132, 199, 0.5)'
                        }
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    ))}
                  </g>

                  {/* Layer 3: Concentric Ring with Radar Degree Ticks */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="124"
                    stroke="rgba(0, 229, 255, 0.4)"
                    strokeWidth="1.5"
                  />
                  <g>
                    {radarTicks.map((tick, i) => (
                      <line
                        key={`tick-${i}`}
                        x1={tick.x1}
                        y1={tick.y1}
                        x2={tick.x2}
                        y2={tick.y2}
                        stroke={tick.isMajor ? '#00e5ff' : 'rgba(0, 229, 255, 0.4)'}
                        strokeWidth={tick.isMajor ? '1.8' : '1'}
                      />
                    ))}
                  </g>

                  {/* Layer 4: Inner Cyan Track Circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="105"
                    stroke="rgba(56, 189, 248, 0.3)"
                    strokeWidth="1"
                    strokeDasharray="6 4"
                    transform={`rotate(${rotation * 0.6}, ${cx}, ${cy})`}
                  />

                  {/* ================= MECHANICAL GEARS ASSEMBLY ================= */}
                  {/* SATELLITE GEAR 1 (Top Right, Counter-Clockwise) */}
                  <g
                    transform={`rotate(${-(12 / 8) * rotation - 20}, ${sat1X}, ${sat1Y})`}
                    className="cursor-pointer"
                  >
                    <path
                      d={sat1GearPath}
                      fill="rgba(14, 165, 233, 0.25)"
                      stroke="url(#satGearGradient)"
                      strokeWidth="2"
                    />
                    <circle
                      cx={sat1X}
                      cy={sat1Y}
                      r="10"
                      fill="#020617"
                      stroke="#00e5ff"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* SATELLITE GEAR 2 (Bottom Left, Counter-Clockwise) */}
                  <g
                    transform={`rotate(${-(12 / 7) * rotation + 15}, ${sat2X}, ${sat2Y})`}
                    className="cursor-pointer"
                  >
                    <path
                      d={sat2GearPath}
                      fill="rgba(6, 182, 212, 0.25)"
                      stroke="url(#satGearGradient)"
                      strokeWidth="2"
                    />
                    <circle
                      cx={sat2X}
                      cy={sat2Y}
                      r="8"
                      fill="#020617"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* SATELLITE GEAR 3 (Bottom Right, Counter-Clockwise) */}
                  <g
                    transform={`rotate(${-2 * rotation + 40}, ${sat3X}, ${sat3Y})`}
                    className="cursor-pointer"
                  >
                    <path
                      d={sat3GearPath}
                      fill="rgba(59, 130, 246, 0.25)"
                      stroke="url(#satGearGradient)"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx={sat3X}
                      cy={sat3Y}
                      r="7"
                      fill="#020617"
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* CENTRAL MAIN GEAR (Large, Clockwise) */}
                  <g
                    transform={`rotate(${rotation}, ${cx}, ${cy})`}
                    className="cursor-pointer"
                  >
                    <path
                      d={mainGearPath}
                      fill="rgba(0, 229, 255, 0.22)"
                      stroke="url(#gearGradient)"
                      strokeWidth="2.5"
                      style={{
                        filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.7))',
                      }}
                    />

                    {/* Spoke Cutout Holes */}
                    {Array.from({ length: 6 }).map((_, i) => {
                      const holeAngle = (i * 60 * Math.PI) / 180;
                      const hx = cx + Math.cos(holeAngle) * 26;
                      const hy = cy + Math.sin(holeAngle) * 26;
                      return (
                        <circle
                          key={`spoke-${i}`}
                          cx={hx}
                          cy={hy}
                          r="6"
                          fill="#020617"
                          stroke="#00e5ff"
                          strokeWidth="1.5"
                        />
                      );
                    })}

                    {/* Central Axle Circle */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r="16"
                      fill="#020617"
                      stroke="#00e5ff"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Central Pulsing Energy Core */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill="#00e5ff"
                    className="animate-pulse"
                    style={{
                      filter: 'drop-shadow(0 0 12px #00e5ff)',
                    }}
                  />
                </svg>

                {/* Central HUD Core Label Pill */}
                <div
                  className="absolute bottom-4 px-3 py-1 rounded-full bg-slate-950/90 border border-cyan-400/50 text-[10px] font-mono text-cyan-300 tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,229,255,0.4)] cursor-pointer"
                  onClick={() => setActiveDomain(null)}
                >
                  <RotateCcw className="w-3 h-3 text-cyan-400" />
                  <span>RESET OVERVIEW</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: 4 Elongated Horizontal Capsules */}
            <div className="lg:col-span-4 flex flex-col gap-3.5 sm:gap-4 justify-center order-3">
              {rightDomains.map((domain) => {
                const isSelected = activeDomain?.id === domain.id;
                const isHovered = hoveredDomain?.id === domain.id;
                const Icon = domain.icon;

                return (
                  <motion.div
                    key={domain.id}
                    className="relative cursor-pointer"
                    onMouseEnter={() => setHoveredDomain(domain)}
                    onMouseLeave={() => setHoveredDomain(null)}
                    onClick={() =>
                      setActiveDomain(isSelected ? null : domain)
                    }
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Elongated Capsule Card */}
                    <div
                      className={`p-3.5 sm:p-4 rounded-2xl flex items-center gap-3.5 backdrop-blur-xl border transition-all duration-300 relative overflow-hidden ${
                        isSelected || isHovered
                          ? 'bg-slate-900/95 border-cyan-400 shadow-[0_0_30px_rgba(0,229,255,0.45)]'
                          : 'bg-slate-950/80 border-cyan-500/25 hover:border-cyan-400/60'
                      }`}
                      style={{
                        background:
                          isSelected || isHovered
                            ? 'linear-gradient(270deg, rgba(14, 165, 233, 0.25) 0%, rgba(2, 6, 23, 0.95) 100%)'
                            : 'linear-gradient(270deg, rgba(8, 20, 48, 0.75) 0%, rgba(2, 6, 23, 0.9) 100%)',
                      }}
                    >
                      {/* Right glowing neon border bar */}
                      <div
                        className="absolute right-0 top-0 bottom-0 w-1.5 transition-all duration-300"
                        style={{
                          backgroundColor: domain.color,
                          boxShadow: `0 0 12px ${domain.glowColor}`,
                        }}
                      />

                      {/* Circular Glowing Icon Badge */}
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300"
                        style={{
                          borderColor: domain.color,
                          background: `radial-gradient(circle, ${domain.color}35 0%, transparent 80%)`,
                          color: domain.color,
                          boxShadow: isSelected || isHovered ? `0 0 18px ${domain.glowColor}` : 'none',
                        }}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[9px] font-mono text-cyan-400 tracking-wider">
                            {domain.tag}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 font-bold">
                            {domain.proficiency}%
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-foreground truncate">
                          {domain.name}
                        </h4>
                        <p className="text-[11px] font-mono text-muted-foreground truncate">
                          {domain.keyTechs.slice(0, 3).join(' • ')}
                        </p>
                      </div>

                      {/* Selection Indicator Ring */}
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 animate-pulse" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* BOTTOM CYBERNETIC WAVE MESH (Matching wave grid at the bottom of media_1794767562927_b9a6c6b0.jpg) */}
          <div className="w-full h-16 mt-6 relative overflow-hidden pointer-events-none opacity-60">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 60"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 45 C150 15, 300 55, 450 30 C600 5, 750 50, 1000 25"
                stroke="rgba(0, 229, 255, 0.4)"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M0 50 C200 35, 400 60, 600 35 C800 10, 900 45, 1000 35"
                stroke="rgba(56, 189, 248, 0.3)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M0 55 C120 40, 280 50, 500 40 C720 30, 850 55, 1000 45"
                stroke="rgba(99, 102, 241, 0.25)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: 3D HOLOGRAPHIC ORBITAL HUB (From Image 6: Postora Command Center) */}
      {/* ========================================================================= */}
      {displayMode === 'orbital' && (
        <div className="relative w-full h-[460px] md:h-[520px] flex items-center justify-center select-none overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <ellipse
              cx="50%"
              cy="50%"
              rx="230"
              ry="90"
              fill="none"
              stroke="rgba(0, 229, 255, 0.25)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <ellipse
              cx="50%"
              cy="50%"
              rx="150"
              ry="60"
              fill="none"
              stroke="rgba(59, 130, 246, 0.2)"
              strokeWidth="1"
            />
          </svg>

          {/* Central Reactor Core */}
          <motion.div
            className="absolute z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center p-2 cursor-pointer"
            style={{
              background:
                'radial-gradient(circle, rgba(0, 229, 255, 0.3) 0%, rgba(9, 24, 56, 0.95) 75%)',
              boxShadow:
                '0 0 50px rgba(0, 229, 255, 0.6), inset 0 0 25px rgba(0, 229, 255, 0.4)',
              border: '2px solid rgba(0, 229, 255, 0.6)',
            }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setActiveDomain(null)}
          >
            <motion.div
              className="absolute -inset-2 rounded-full border border-cyan-400/30 border-dashed pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
            <Zap className="w-6 h-6 text-cyan-300 drop-shadow-[0_0_10px_#00e5ff] mb-1 animate-pulse" />
            <span className="font-display font-black text-[11px] sm:text-xs text-center text-cyan-200 tracking-wider">
              CORE
            </span>
            <span className="text-[9px] font-mono text-cyan-400/80 uppercase">REACTOR</span>
          </motion.div>

          {/* 3D Orbiting Glass Cards */}
          {ECOSYSTEM_DOMAINS.map((domain, index) => {
            const pos = getOrbitalCoordinates(index, ECOSYSTEM_DOMAINS.length, 230, 90);
            const scale = 0.78 + (pos.z + 1) * 0.22;
            const opacity = 0.5 + (pos.z + 1) * 0.25;
            const zIndex = Math.round((pos.z + 1) * 20);
            const isSelected = activeDomain?.id === domain.id;
            const Icon = domain.icon;

            return (
              <motion.div
                key={domain.id}
                className="absolute cursor-pointer transition-transform duration-200"
                style={{
                  transform: `translate3d(${pos.x}px, ${pos.y}px, 0px) scale(${
                    isSelected ? 1.25 : scale
                  })`,
                  zIndex: isSelected ? 50 : zIndex,
                  opacity: isSelected ? 1 : opacity,
                }}
                onClick={() => setActiveDomain(domain)}
                whileHover={{ scale: 1.2 }}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 backdrop-blur-xl transition-all duration-300 shadow-xl ${
                    isSelected
                      ? 'bg-slate-950/95 border-2 text-white shadow-[0_0_30px_rgba(0,229,255,0.7)]'
                      : 'bg-slate-950/75 border text-foreground hover:border-cyan-400/60'
                  }`}
                  style={{
                    borderColor: isSelected ? domain.color : 'rgba(56, 189, 248, 0.25)',
                    boxShadow: isSelected ? `0 0 25px ${domain.glowColor}` : undefined,
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      background: `radial-gradient(circle, ${domain.color}30 0%, transparent 80%)`,
                      borderColor: domain.color,
                      color: domain.color,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-xs tracking-wide">
                      {domain.name}
                    </span>
                    <span className="text-[9px] font-mono text-muted-foreground">{domain.level}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: CYBER HUD MATRIX (From Postora Image 7 / HUD Command Grid) */}
      {/* ========================================================================= */}
      {displayMode === 'matrix' && (
        <div className="py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECOSYSTEM_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              const isSelected = activeDomain?.id === domain.id;

              return (
                <motion.div
                  key={domain.id}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border relative ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-400 shadow-[0_0_25px_rgba(0,229,255,0.4)] scale-105'
                      : 'glass-panel border-cyan-500/20 hover:border-cyan-400/50'
                  }`}
                  onClick={() => setActiveDomain(domain)}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border"
                      style={{
                        background: `radial-gradient(circle, ${domain.color}30 0%, transparent 80%)`,
                        borderColor: domain.color,
                        color: domain.color,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-foreground">
                        {domain.name}
                      </h4>
                      <span className="text-[10px] font-mono text-cyan-300/80">
                        {domain.tag}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                      <span>Proficiency</span>
                      <span className="text-cyan-300 font-bold">{domain.proficiency}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden border border-cyan-500/20">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_8px_#00e5ff]"
                        style={{ width: `${domain.proficiency}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SELECTED / HOVERED TELEMETRY INSPECTOR (Deep-Dive Panel) */}
      {/* ========================================================================= */}
      <motion.div
        key={currentHighlight.id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-6 p-5 sm:p-6 rounded-2xl bg-slate-950/85 border border-cyan-500/35 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_0_35px_rgba(0,0,0,0.55)] relative z-20"
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border-2"
            style={{
              borderColor: currentHighlight.color,
              background: `radial-gradient(circle, ${currentHighlight.color}30 0%, transparent 80%)`,
              color: currentHighlight.color,
              boxShadow: `0 0 20px ${currentHighlight.glowColor}`,
            }}
          >
            <currentHighlight.icon className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                {currentHighlight.tag}
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                VERIFIED CREDENTIAL & EXPERIENCE
              </span>
            </div>

            <h4 className="text-lg sm:text-xl font-display font-bold text-foreground">
              {currentHighlight.name}
              <span className="ml-2 text-xs font-mono text-cyan-400 font-normal">
                [{currentHighlight.level} // {currentHighlight.proficiency}%]
              </span>
            </h4>

            <p className="text-xs text-muted-foreground mt-1 max-w-xl">
              {currentHighlight.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-2">
              {currentHighlight.keyTechs.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-slate-900 border border-cyan-500/20 text-[10px] font-mono text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Project Deployment Footprint & Actions */}
        <div className="md:text-right border-t md:border-t-0 md:border-l border-cyan-500/25 pt-4 md:pt-0 md:pl-6 shrink-0 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-muted-foreground block mb-1">
              Production Footprint:
            </span>
            <p className="text-xs font-mono text-cyan-300 font-semibold max-w-xs">
              {currentHighlight.projects.join(' • ')}
            </p>
            <span className="text-[10px] font-mono text-muted-foreground block mt-1">
              {currentHighlight.metrics}
            </span>
          </div>

          <div className="flex items-center md:justify-end gap-3 mt-3">
            {activeDomain && (
              <button
                type="button"
                onClick={() => setActiveDomain(null)}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Clear Selection</span>
              </button>
            )}
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:text-white transition-colors"
            >
              <span>View Verified Projects</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OrbitalTechStack;
