import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Sparkles,
  Calendar,
  Layers,
  Shield,
  Zap,
  Brain,
  Code2,
  CheckCircle2,
  ArrowRight,
  Store,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import { useHideBottomNav } from '@/lib/bottomNavVisibility';

// Suit mappings and neon theme palettes matching the reference image (Spade, Heart, Club, Diamond)
const SUIT_MAP: Record<
  string,
  {
    symbol: string;
    icon: React.ElementType;
    neonColor: string;
    glowColor: string;
    badgeColor: string;
    textColor: string;
  }
> = {
  'supportsphere-ai': {
    symbol: '♠',
    icon: Brain,
    neonColor: '#00e5ff',
    glowColor: 'rgba(0, 229, 255, 0.8)',
    badgeColor: 'bg-cyan-950 text-cyan-300 border-cyan-500/40',
    textColor: 'text-cyan-300',
  },
  'credit-card-fraud-detection': {
    symbol: '♥',
    icon: Zap,
    neonColor: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.85)',
    badgeColor: 'bg-pink-950 text-pink-300 border-pink-500/40',
    textColor: 'text-pink-300',
  },
  'hybrid-blockchain-cloud-storage': {
    symbol: '♣',
    icon: Shield,
    neonColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.85)',
    badgeColor: 'bg-purple-950 text-purple-300 border-purple-500/40',
    textColor: 'text-purple-300',
  },
  'shree-creation': {
    symbol: '✦',
    icon: Store,
    neonColor: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.85)',
    badgeColor: 'bg-orange-950 text-orange-300 border-orange-500/40',
    textColor: 'text-orange-300',
  },
  'personal-portfolio': {
    symbol: '♦',
    icon: Code2,
    neonColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.85)',
    badgeColor: 'bg-sky-950 text-sky-300 border-sky-500/40',
    textColor: 'text-sky-300',
  },
  'disease-prediction-system': {
    symbol: '★',
    icon: Sparkles,
    neonColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.85)',
    badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-500/40',
    textColor: 'text-emerald-300',
  },
  'real-time-chat-application': {
    symbol: '⚡',
    icon: Zap,
    neonColor: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.85)',
    badgeColor: 'bg-amber-950 text-amber-300 border-amber-500/40',
    textColor: 'text-amber-300',
  },
  'mern-auth-system': {
    symbol: '🛡️',
    icon: Shield,
    neonColor: '#6366f1',
    glowColor: 'rgba(99, 102, 241, 0.85)',
    badgeColor: 'bg-indigo-950 text-indigo-300 border-indigo-500/40',
    textColor: 'text-indigo-300',
  },
};

interface HolographicProjectCarouselProps {
  onSelectProject?: (project: ProjectItem) => void;
}

const HolographicProjectCarousel: React.FC<HolographicProjectCarouselProps> = ({
  onSelectProject,
}) => {
  // We showcase the featured + key flagship projects in the 3D cylinder
  const carouselProjects = PROJECTS.slice(0, 6);
  const [rotation, setRotation] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  useHideBottomNav(inspectedProject !== null);

  // Auto-rotation loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.35) % 360);
    }, 35);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Update active index based on which card is closest to the front (z = 1)
  useEffect(() => {
    const total = carouselProjects.length;
    let closestIndex = 0;
    let maxZ = -Infinity;

    carouselProjects.forEach((_, index) => {
      const angleInDeg = (index / total) * 360 + rotation;
      const angleInRad = (angleInDeg * Math.PI) / 180;
      const z = Math.cos(angleInRad);
      if (z > maxZ) {
        maxZ = z;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, [rotation, carouselProjects.length]);

  // Navigation handlers
  const handlePrev = () => {
    const total = carouselProjects.length;
    const step = 360 / total;
    setRotation((prev) => prev - step);
  };

  const handleNext = () => {
    const total = carouselProjects.length;
    const step = 360 / total;
    setRotation((prev) => prev + step);
  };

  const handleCardClick = (project: ProjectItem, index: number) => {
    // Center the clicked card
    const total = carouselProjects.length;
    const targetAngle = 0; // Front is at 0 degrees (cos = 1)
    const currentCardAngle = (index / total) * 360 + rotation;
    const diff = targetAngle - currentCardAngle;
    setRotation((prev) => prev + diff);

    // If it's already in front, open inspection modal
    if (activeIndex === index) {
      setInspectedProject(project);
    }
  };

  // Generate coordinates for cylindrical holographic placement
  const getCardTransform = (index: number, total: number, radiusX = 260, radiusY = 35) => {
    const angleInDeg = (index / total) * 360 + rotation;
    const angleInRad = (angleInDeg * Math.PI) / 180;
    const x = Math.sin(angleInRad) * radiusX;
    const y = Math.sin(angleInRad * 2) * 8; // gentle subtle vertical floating wave
    const z = Math.cos(angleInRad); // -1 (back) to +1 (front)
    const scale = 0.72 + (z + 1) * 0.28;
    const opacity = 0.4 + (z + 1) * 0.3;
    const zIndex = Math.round((z + 1) * 30);

    return { x, y, z, scale, opacity, zIndex, angleInDeg };
  };

  // Floating ambient neon chips / particles (poker chips / crystal diamonds like reference image)
  const floatingChips = [
    { x: -180, y: -45, color: '#ec4899', size: 10, delay: 0 },
    { x: 190, y: -30, color: '#00e5ff', size: 12, delay: 1 },
    { x: -220, y: 35, color: '#a855f7', size: 14, delay: 2 },
    { x: 230, y: 40, color: '#38bdf8', size: 10, delay: 1.5 },
    { x: -110, y: 60, color: '#fbbf24', size: 8, delay: 0.5 },
    { x: 120, y: -70, color: '#ec4899', size: 11, delay: 2.5 },
  ];

  const activeProject = carouselProjects[activeIndex] || carouselProjects[0];
  const activeSuit = SUIT_MAP[activeProject.id] || SUIT_MAP['supportsphere-ai'];

  return (
    <div className="w-full relative select-none" data-no-swipe>
      {/* ========================================================================= */}
      {/* 3D HOLOGRAPHIC TELEPORTATION CYLINDER (Matching media_1794768770480_b55d41e9.jpg) */}
      {/* ========================================================================= */}
      <div className="relative w-full h-[520px] sm:h-[580px] md:h-[620px] flex items-center justify-center overflow-hidden rounded-3xl glass-panel border border-cyan-500/35 shadow-[0_20px_80px_rgba(0,0,0,0.7)]">
        {/* Sci-Fi HUD Corner Brackets */}
        <div className="hud-bracket absolute inset-0 pointer-events-none rounded-3xl" />

        {/* Ambient Radial Deep Glow Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[360px] rounded-full bg-gradient-to-r from-purple-600/15 via-cyan-500/20 to-blue-600/15 blur-[120px] pointer-events-none" />

        {/* ================= SVG UPPER EMITTER CEILING & LOWER BASE PEDESTAL ================= */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Upper Neon Purple Gradient */}
            <linearGradient id="upperPurpleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
            </linearGradient>

            {/* Lower Neon Cyan / Blue Gradient */}
            <linearGradient id="lowerCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.9" />
            </linearGradient>

            <radialGradient id="portalCoreBeam" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#ec4899" stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ---------------- UPPER EMITTER CEILING (Purple / Magenta Rings) ---------------- */}
          <g transform="translate(400, 80)">
            {/* Outer Segmented Purple Ring */}
            <ellipse
              cx="0"
              cy="0"
              rx="230"
              ry="50"
              stroke="url(#upperPurpleGrad)"
              strokeWidth="2.5"
              strokeDasharray="28 12 8 12"
              className="drop-shadow-[0_0_15px_#c084fc]"
              transform={`rotate(${rotation * 0.5})`}
            />
            {/* Mid Ring */}
            <ellipse
              cx="0"
              cy="0"
              rx="170"
              ry="36"
              stroke="rgba(236, 72, 153, 0.7)"
              strokeWidth="2"
              strokeDasharray="40 20"
              transform={`rotate(${-rotation * 0.7})`}
            />
            {/* Inner Core Iris */}
            <ellipse
              cx="0"
              cy="0"
              rx="110"
              ry="22"
              stroke="#ec4899"
              strokeWidth="3"
              fill="rgba(236, 72, 153, 0.15)"
              className="drop-shadow-[0_0_20px_#ec4899]"
            />

            {/* Downward Vertical Laser Stream Rays */}
            <line
              x1="-140"
              y1="25"
              x2="-140"
              y2="180"
              stroke="rgba(192, 132, 252, 0.3)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
            <line
              x1="140"
              y1="25"
              x2="140"
              y2="180"
              stroke="rgba(192, 132, 252, 0.3)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
          </g>

          {/* ---------------- HORIZONTAL ORBITAL LASER BEAM RINGS ---------------- */}
          <g transform="translate(400, 300)">
            {/* Mid Horizontal Orbit Ring 1 (Behind cards) */}
            <ellipse
              cx="0"
              cy="-60"
              rx="290"
              ry="38"
              stroke="rgba(0, 229, 255, 0.6)"
              strokeWidth="2"
              strokeDasharray="60 30"
              transform={`rotate(${rotation * 0.4})`}
              className="drop-shadow-[0_0_15px_#00e5ff]"
            />
            {/* Mid Horizontal Orbit Ring 2 */}
            <ellipse
              cx="0"
              cy="50"
              rx="280"
              ry="36"
              stroke="rgba(236, 72, 153, 0.55)"
              strokeWidth="2"
              strokeDasharray="40 20"
              transform={`rotate(${-rotation * 0.4})`}
              className="drop-shadow-[0_0_12px_#ec4899]"
            />
          </g>

          {/* ---------------- LOWER PEDESTAL PLATFORM (Cyan / Electric Blue Rings) ---------------- */}
          <g transform="translate(400, 520)">
            {/* Outermost Concentric Base Floor */}
            <ellipse
              cx="0"
              cy="0"
              rx="270"
              ry="58"
              stroke="rgba(0, 229, 255, 0.3)"
              strokeWidth="1.5"
            />
            {/* Segmented Cyan Rotating Track */}
            <ellipse
              cx="0"
              cy="0"
              rx="230"
              ry="48"
              stroke="url(#lowerCyanGrad)"
              strokeWidth="3"
              strokeDasharray="36 16 10 16"
              transform={`rotate(${-rotation * 0.6})`}
              className="drop-shadow-[0_0_20px_#00e5ff]"
            />
            {/* Inner Glowing Plate */}
            <ellipse
              cx="0"
              cy="0"
              rx="160"
              ry="32"
              fill="rgba(0, 229, 255, 0.18)"
              stroke="#00e5ff"
              strokeWidth="2"
              className="drop-shadow-[0_0_30px_#00e5ff]"
            />
            {/* Core Circular Emitter Center */}
            <ellipse cx="0" cy="0" rx="90" ry="18" fill="#00e5ff" className="animate-pulse" />
          </g>
        </svg>

        {/* Central Anamorphic Lens Flare Beam */}
        <div
          className="absolute z-10 w-64 h-1.5 rounded-full pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(0, 229, 255, 0.9) 50%, transparent 100%)',
            boxShadow: '0 0 25px 5px rgba(0, 229, 255, 0.7)',
          }}
        />

        {/* Orbiting Ambient 3D Neon Crystals / Chips (Matching reference image chips) */}
        {floatingChips.map((chip, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none z-20 shadow-lg"
            style={{
              width: chip.size,
              height: chip.size,
              backgroundColor: chip.color,
              boxShadow: `0 0 15px ${chip.color}`,
              transform: `translate3d(${chip.x}px, ${chip.y}px, 0)`,
            }}
            animate={{
              y: [chip.y - 12, chip.y + 12, chip.y - 12],
              scale: [1, 1.25, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: chip.delay,
            }}
          />
        ))}

        {/* ================= 3D CYLINDRICAL FLOATING HOLOGRAPHIC CARDS ================= */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          {carouselProjects.map((project, index) => {
            const transform = getCardTransform(
              index,
              carouselProjects.length,
              window.innerWidth < 640 ? 170 : 260
            );
            const isFront = activeIndex === index;
            const suit = SUIT_MAP[project.id] || SUIT_MAP['supportsphere-ai'];
            const Icon = suit.icon;

            return (
              <motion.div
                key={project.id}
                className="absolute cursor-pointer transition-transform duration-200"
                style={{
                  transform: `translate3d(${transform.x}px, ${transform.y}px, 0px) scale(${
                    isFront ? 1.08 : transform.scale
                  })`,
                  zIndex: isFront ? 40 : transform.zIndex,
                  opacity: isFront ? 1 : transform.opacity,
                }}
                onClick={() => handleCardClick(project, index)}
                whileHover={{ scale: isFront ? 1.12 : transform.scale * 1.15 }}
              >
                {/* Holographic Glowing Card Body (Matching 4 Ace Cards in reference image) */}
                <div
                  className={`w-[160px] sm:w-[195px] md:w-[210px] h-[240px] sm:h-[285px] md:h-[305px] rounded-2xl p-3 sm:p-4 flex flex-col justify-between backdrop-blur-2xl transition-all duration-300 relative overflow-hidden ${
                    isFront
                      ? 'bg-slate-950/90 border-2 shadow-[0_0_35px_rgba(0,229,255,0.7)]'
                      : 'bg-slate-950/70 border hover:border-cyan-400/80 shadow-2xl'
                  }`}
                  style={{
                    borderColor: isFront ? suit.neonColor : 'rgba(56, 189, 248, 0.35)',
                    boxShadow: isFront
                      ? `0 0 35px ${suit.glowColor}, inset 0 0 20px ${suit.glowColor}`
                      : undefined,
                  }}
                >
                  {/* Card Corner Top-Left Pip */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col items-center">
                      <span className="font-display font-black text-xs sm:text-sm text-foreground">
                        {suit.symbol}
                      </span>
                      <span
                        className="text-[10px] font-mono font-bold leading-none"
                        style={{ color: suit.neonColor }}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${suit.badgeColor}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Center Glowing Neon Emblem */}
                  <div className="my-auto flex flex-col items-center justify-center text-center">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border-2 mb-2 transition-transform duration-300"
                      style={{
                        borderColor: suit.neonColor,
                        background: `radial-gradient(circle, ${suit.neonColor}35 0%, transparent 80%)`,
                        color: suit.neonColor,
                        boxShadow: `0 0 20px ${suit.glowColor}`,
                      }}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    <h4 className="font-display font-bold text-xs sm:text-sm text-foreground line-clamp-2 px-1">
                      {project.title}
                    </h4>

                    <span className="text-[10px] font-mono text-muted-foreground mt-1">
                      {project.timeline} // {project.status}
                    </span>
                  </div>

                  {/* Card Corner Bottom-Right Pip & Action */}
                  <div className="flex items-center justify-between pt-2 border-t border-cyan-500/20">
                    <div className="flex flex-wrap gap-1">
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-cyan-500/20 text-cyan-200">
                        {project.technologies[0]}
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="font-display font-black text-xs sm:text-sm text-foreground">
                        {suit.symbol}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= CONTROLLER HUD BAR (Bottom Overlay) ================= */}
        <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-cyan-500/30 shadow-lg">
          {/* Active Project Title & Quick Stats */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm border"
              style={{
                borderColor: activeSuit.neonColor,
                color: activeSuit.neonColor,
                backgroundColor: `${activeSuit.neonColor}20`,
              }}
            >
              {activeSuit.symbol}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display font-bold text-sm text-foreground">
                  {activeProject.title}
                </h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 hidden sm:inline">
                  {activeProject.category}
                </span>
              </div>
              <p className="text-[11px] font-mono text-muted-foreground truncate max-w-xs sm:max-w-md">
                {activeProject.subtitle}
              </p>
            </div>
          </div>

          {/* Carousel Navigation & Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="p-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors"
              title="Previous Project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors"
              title={isPlaying ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="p-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 transition-colors"
              title="Next Project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setInspectedProject(activeProject)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-display font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:shadow-[0_0_25px_rgba(0,229,255,0.6)] transition-all active:scale-95"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>INSPECT ARCHITECTURE</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FULL-SCREEN GLASSMORPHIC PROJECT INSPECTION MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {inspectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-3xl glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-[0_20px_90px_rgba(0,0,0,0.85)] max-h-[90vh] overflow-y-auto relative"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 border border-cyan-500/30 text-muted-foreground hover:text-white hover:border-cyan-400 transition-colors"
                title="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {inspectedProject.category}
                    </span>
                    <span className="text-xs font-mono text-cyan-400">
                      {inspectedProject.timeline} // {inspectedProject.status}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-foreground">
                    {inspectedProject.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-cyan-400 font-medium mb-4">
                {inspectedProject.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                {inspectedProject.description}
              </p>

              {/* Architecture & Cryptographic Principles Box */}
              {inspectedProject.architectureNotes && (
                <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-cyan-500/25">
                  <span className="text-xs font-mono text-cyan-300 font-bold block mb-1">
                    SYSTEM ARCHITECTURE & METHODOLOGY:
                  </span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {inspectedProject.architectureNotes}
                  </p>
                </div>
              )}

              {/* Key Deliverables */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                  Verified Deliverables & Features:
                </h4>
                <div className="space-y-2">
                  {inspectedProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="mb-6 pt-4 border-t border-cyan-500/20">
                <span className="text-xs font-mono text-muted-foreground block mb-2">
                  Technologies Utilized:
                </span>
                <div className="flex flex-wrap gap-2">
                  {inspectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-500/20 text-xs font-mono text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cyan-500/20">
                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-mono text-muted-foreground hover:text-white"
                >
                  Close Inspection
                </button>

                <div className="flex items-center gap-3">
                  {inspectedProject.githubUrl && (
                    <a
                      href={inspectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 text-xs font-mono flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {inspectedProject.liveUrl && (
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                    >
                      <span>Open Live Production</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HolographicProjectCarousel;
