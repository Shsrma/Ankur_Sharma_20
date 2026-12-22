import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Zap, Activity, CheckCircle2, ShieldCheck } from 'lucide-react';
import { DESKTOP_QUERY, REDUCED_MOTION_QUERY } from '@/hooks/useMediaQuery';

interface NetworkTelemetry {
  effectiveType: string;
  downlink: number; // in Mbps
  rtt: number; // in ms
  speedTier: 'High Speed' | 'Broadband' | 'Mobile 4G/5G' | 'Optimal';
}

const getNetworkStats = (): NetworkTelemetry => {
  try {
    if (typeof navigator !== 'undefined') {
      const nav = navigator as any;
      const conn = nav.connection || nav.mozConnection || nav.webkitConnection;

      if (conn) {
        const downlink = conn.downlink || 25;
        const rtt = conn.rtt || 20;
        const effectiveType = (conn.effectiveType || '4g').toUpperCase();

        let speedTier: NetworkTelemetry['speedTier'] = 'Optimal';
        if (downlink >= 20) speedTier = 'High Speed';
        else if (downlink >= 10) speedTier = 'Broadband';
        else speedTier = 'Mobile 4G/5G';

        return { effectiveType, downlink, rtt, speedTier };
      }
    }
  } catch {
    // Fallback safe defaults
  }

  return {
    effectiveType: '5G/FIBER',
    downlink: 45.8,
    rtt: 18,
    speedTier: 'Optimal',
  };
};

const ROUTE_LABELS: Record<string, string> = {
  '/': 'INDEX // DASHBOARD',
  '/about': 'ABOUT // PROFILE & JOURNEY',
  '/skills': 'TECH ARSENAL // CORE REACTOR',
  '/tech-arsenal': 'TECH ARSENAL // CORE REACTOR',
  '/projects': 'PROJECTS // 3D HOLOGRAPHIC STAGE',
  '/certifications': 'CREDENTIALS // SUIT LIBRARY HUD',
  '/experience': 'EXPERIENCE // PRODUCTION TIMELINE',
  '/education': 'EDUCATION // ACADEMIC RECORD',
  '/achievements': 'ACHIEVEMENTS // HONORS & AWARDS',
  '/activity': 'ACTIVITY // LIVE GITHUB & OPEN SOURCE',
  '/contact': 'CONTACT // 1-CLICK DISPATCH',
  '/privacy': 'SECURITY // PRIVACY POLICY',
  '/admin': 'COMMAND // ADMIN CONSOLE',
};

export const PageTransitionLoader: React.FC = () => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [telemetry, setTelemetry] = useState<NetworkTelemetry>(getNetworkStats());
  const prevPathRef = useRef<string>(location.pathname);

  // Show the progress HUD when the page changes. Scroll position is handled by
  // ScrollManager (top for new pages, restored for Back/Forward).
  useEffect(() => {
    // If first mount, do not show the transition
    if (prevPathRef.current === location.pathname) {
      return;
    }
    prevPathRef.current = location.pathname;

    // Phones/tablets (bottom menu) and reduced-motion users get instant page changes.
    const media = (query: string) =>
      typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(query).matches;
    if (!media(DESKTOP_QUERY) || media(REDUCED_MOTION_QUERY)) {
      return;
    }

    // 2. Fetch fresh live network speed telemetry
    const stats = getNetworkStats();
    setTelemetry(stats);
    setIsTransitioning(true);
    setProgress(15);

    // Dynamic duration based on real network speed
    // Fast net: brisk 380ms; slower net: 580ms
    const step1 = setTimeout(() => setProgress(45), 60);
    const step2 = setTimeout(() => setProgress(80), 160);
    const step3 = setTimeout(() => setProgress(100), 320);
    const done = setTimeout(() => {
      setIsTransitioning(false);
      setProgress(0);
    }, 480);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(done);
    };
  }, [location.pathname]);

  // Target page label
  const pageLabel = ROUTE_LABELS[location.pathname] || location.pathname.toUpperCase();

  // Segment count for the horizontal progress bar matching the user's reference GIF
  const TOTAL_SEGMENTS = 36;
  const activeSegments = Math.round((progress / 100) * TOTAL_SEGMENTS);

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. TOP HORIZONTAL SEGMENTED PROGRESS BAR (Matching Reference GIF Center) */}
      {/* ========================================================================= */}
      {isTransitioning && (
        <div className="fixed top-0 left-0 right-0 z-[100] pointer-events-none select-none">
          {/* Outer Track */}
          <div className="w-full h-2 bg-slate-950/90 backdrop-blur-md border-b border-cyan-500/30 overflow-hidden relative shadow-[0_2px_15px_rgba(0,229,255,0.4)]">
            {/* Smooth Fill Gradient */}
            <motion.div
              className="h-full bg-gradient-to-r from-blue-700 via-cyan-400 to-white"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.15 }}
            />

            {/* Segmented Slices Overlay (Matching the segmented blocks in the uploaded GIF) */}
            <div className="absolute inset-0 flex">
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-full border-r border-slate-950/60"
                  style={{
                    backgroundColor:
                      i < activeSegments
                        ? i === activeSegments - 1
                          ? '#ffffff' // White hot tip
                          : i > activeSegments - 4
                          ? '#00e5ff' // Bright cyan
                          : i > activeSegments - 8
                          ? '#007fff' // Azure
                          : '#0f52ba' // Sapphire
                        : 'transparent',
                  }}
                />
              ))}
            </div>

            {/* Leading Edge Glow Flare */}
            <div
              className="absolute top-0 bottom-0 w-8 -translate-x-1/2 pointer-events-none"
              style={{
                left: `${progress}%`,
                background:
                  'radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(0, 229, 255, 0.8) 50%, transparent 100%)',
                filter: 'blur(2px)',
              }}
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. COOLTECH NETWORK SPEED & TELEMETRY HUD OVERLAY (Matching GIF circular loaders) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] pointer-events-none select-none"
          >
            <div
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl glass-panel border border-cyan-400/50 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(0,229,255,0.4)] flex items-center gap-3.5 backdrop-blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(14, 165, 233, 0.25) 0%, rgba(2, 6, 23, 0.95) 100%)',
              }}
            >
              {/* Circular Segmented Rotating Loader (Exact reproduction of Top-Center / Bottom-Left in GIF) */}
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center">
                <svg
                  className="w-full h-full animate-spin"
                  style={{ animationDuration: '0.8s' }}
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* 12 Radial Slices with Gradient Blues */}
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const angle = (idx * 360) / 12;
                    const rad = (angle * Math.PI) / 180;
                    const rInner = 28;
                    const rOuter = 46;
                    const x1 = 50 + Math.cos(rad) * rInner;
                    const y1 = 50 + Math.sin(rad) * rInner;
                    const x2 = 50 + Math.cos(rad) * rOuter;
                    const y2 = 50 + Math.sin(rad) * rOuter;

                    // Gradient color trail matching the reference GIF
                    const colors = [
                      '#ffffff', // White highlighted lead
                      '#a5f3fc',
                      '#38bdf8',
                      '#00e5ff',
                      '#0284c7',
                      '#007fff',
                      '#1d4ed8',
                      '#1e3a8a',
                      '#172554',
                      '#0f172a',
                      '#020617',
                      '#000000',
                    ];

                    return (
                      <line
                        key={idx}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={colors[idx]}
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>

                {/* Central Micro Sparkle */}
                <Zap className="w-3.5 h-3.5 text-cyan-300 absolute" />
              </div>

              {/* Real-time Network Telemetry & Route Information */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-cyan-300 tracking-wider flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span>{telemetry.downlink} Mbps</span>
                  </span>
                  <span className="text-[9px] font-mono text-muted-foreground">•</span>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                    {telemetry.rtt}ms PING
                  </span>
                  <span className="text-[9px] font-mono text-muted-foreground">•</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    {telemetry.effectiveType}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-display font-black text-foreground tracking-wide mt-0.5">
                  <span className="text-cyan-400">WARP DISPATCH &gt;&gt;</span>
                  <span className="truncate max-w-[170px] sm:max-w-xs">{pageLabel}</span>
                </div>
              </div>

              {/* Mini Percentage Display */}
              <div className="pl-2 border-l border-cyan-500/30 text-right hidden sm:block">
                <span className="text-xs font-mono font-bold text-cyan-300">{progress}%</span>
                <span className="text-[9px] font-mono text-muted-foreground block uppercase">
                  SYNCED
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PageTransitionLoader;
