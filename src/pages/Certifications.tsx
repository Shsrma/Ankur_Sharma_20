import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Search,
  Trophy,
  Calendar,
  Star,
  ChevronLeft,
  Cpu,
  Layers,
  ShieldCheck,
  Flame,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, ACHIEVEMENTS } from '@/data/certifications';
import { HexagonCertificateCard } from '@/components/HexagonCertificateCard';

const Certifications = () => {
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'internship' && cert.platform === 'Internship') ||
      (filter === 'ibm' && (cert.platform.includes('IBM') || cert.issuer.includes('IBM'))) ||
      (filter === 'coursera' && cert.platform === 'Coursera') ||
      (filter === 'nptel' && cert.platform === 'NPTEL');

    const matchesSearch =
      searchQuery === '' ||
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      {/* Ambient Sci-Fi Glowing Halos */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl">
        {/* Sci-Fi HUD Top Header Bar (Matching Image 1: Suit Library) */}
        <motion.div
          className="glass-panel p-4 sm:p-6 rounded-2xl mb-10 border border-cyan-500/30 shadow-[0_0_40px_rgba(0,229,255,0.15)] relative"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* HUD Corner Tech Brackets */}
          <div className="hud-bracket absolute inset-0 pointer-events-none rounded-2xl" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* Back / Navigation Pill */}
              <Link
                to="/"
                className="w-12 h-12 rounded-xl bg-cyan-950/80 border-2 border-cyan-400 text-cyan-300 flex items-center justify-center hover:bg-cyan-500/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                title="Return Home"
              >
                <ChevronLeft className="w-7 h-7" />
              </Link>

              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400 tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>COMMAND DEXTER0 // SECURITY CLEARANCE LEVEL-4</span>
                </div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-display font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 uppercase drop-shadow-[0_0_20px_rgba(0,229,255,0.6)]">
                  SUIT & CREDENTIAL LIBRARY
                </h1>
              </div>
            </div>

            {/* Live System Telemetry Status */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="px-3.5 py-1.5 rounded-lg bg-slate-950/80 border border-cyan-500/30 text-cyan-300 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>ARCHIVE: 11 RECORDS</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-lg bg-slate-950/80 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>ALL VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Interactive HUD Filter & Search Bar */}
          <div className="mt-6 pt-4 border-t border-cyan-500/20 flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 w-full lg:w-auto">
              {[
                { id: 'all', label: 'ALL CLEARANCES [11]' },
                { id: 'internship', label: 'INTERNSHIPS [3]' },
                { id: 'coursera', label: 'COURSERA (DUKE/UIUC/IBM) [5]' },
                { id: 'ibm', label: 'IBM SKILLS [2]' },
                { id: 'nptel', label: 'NPTEL [2]' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`text-xs font-mono px-3.5 py-2 rounded-xl transition-all border ${
                    filter === btn.id
                      ? 'bg-gradient-to-r from-cyan-500/30 to-blue-600/30 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.4)]'
                      : 'bg-slate-950/50 hover:bg-slate-900 border-border/40 text-muted-foreground hover:text-cyan-300'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search credential or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-200 placeholder:text-muted-foreground outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all"
              />
            </div>
          </div>
        </motion.div>

        {/* Hexagonal Badges Grid (Matching Image 1: 4 in top row, 3 in bottom row) */}
        <div className="mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCerts.map((cert, index) => (
              <HexagonCertificateCard key={cert.id} cert={cert} index={index} />
            ))}
          </div>

          {filteredCerts.length === 0 && (
            <div className="glass-panel p-12 text-center rounded-2xl border border-cyan-500/20">
              <Award className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="font-mono text-sm text-muted-foreground">
                No matching credentials found in the archive for this query.
              </p>
            </div>
          )}
        </div>

        {/* Achievements & Milestones Section (Glassmorphism Style) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-500/30 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
              <Trophy className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                COMPETITIVE EXCELLENCE // MILESTONE RECORDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                Verified Engineering Milestones
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item, index) => (
              <motion.div
                key={item.id}
                className="p-6 rounded-2xl bg-slate-950/60 border border-cyan-500/20 hover:border-cyan-400/50 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.2)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.timeline}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-display font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-cyan-500/10 pt-4 text-xs text-muted-foreground">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Star className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Certifications;
