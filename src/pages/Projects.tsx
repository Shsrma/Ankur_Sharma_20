import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Calendar,
  ArrowUpRight,
  Code2,
  Shield,
  Sparkles,
  Search,
  CheckCircle2,
  Cpu,
  Layers,
  Zap,
  SlidersHorizontal,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import HolographicProjectCarousel from '@/components/HolographicProjectCarousel';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeView, setActiveView] = useState<'hologram' | 'catalog'>('hologram');

  const categories = ['All', 'AI & Data Science', 'Full Stack', 'Security & Cloud'];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      {/* Ambient Radial Glowing Pools */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>ENGINEERED ARCHITECTURES & HOLOGRAPHIC STAGE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-foreground mb-3">
            Projects & Engineered Systems
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Interactive holographic cylinder showcase and production codebases spanning conversational
            AI assistants, financial anomaly classifiers, and cryptographic blockchain storage.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* HOLOGRAPHIC 3D CYLINDER SHOWCASE (Matching media_1794768770480_b55d41e9.jpg) */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>3D HOLOGRAPHIC PROJECT STAGE // INTERACTIVE CAROUSEL</span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground hidden sm:inline">
              Click any floating card to focus & inspect
            </span>
          </div>

          {/* The Holographic Chamber Component */}
          <HolographicProjectCarousel />
        </motion.div>

        {/* ========================================================================= */}
        {/* COMPLETE GLASSMORPHIC PROJECTS DIRECTORY & CATALOG */}
        {/* ========================================================================= */}
        <div id="project-directory" className="space-y-8">
          {/* Section Divider & Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glass-panel p-4 sm:p-5 rounded-3xl border border-cyan-500/25 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg"
          >
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                    selectedCategory === cat
                      ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                      : 'bg-slate-950/60 hover:bg-slate-900 border-border/40 text-muted-foreground hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects by tech (e.g. Python, React)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-200 placeholder:text-muted-foreground outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </motion.div>

          {/* Results Summary */}
          <div className="flex items-center justify-between px-2 text-xs font-mono text-muted-foreground">
            <span>
              Showing {filteredProjects.length} of {PROJECTS.length} Engineered Systems
            </span>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-cyan-400 hover:underline"
              >
                Clear Category Filter
              </button>
            )}
          </div>

          {/* Projects Cards List */}
          <div className="grid grid-cols-1 gap-8">
            {filteredProjects.map((project: ProjectItem, index: number) => (
              <motion.div
                key={project.id}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/25 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,229,255,0.25)] group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                whileHover={{ y: -3 }}
              >
                <div className="relative z-10">
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-2.5 text-xs font-mono text-muted-foreground mb-2 flex-wrap">
                        <span className="flex items-center gap-1 text-cyan-300">
                          <Calendar className="w-3.5 h-3.5" />
                          {project.timeline}
                        </span>
                        <span>•</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold">
                          {project.category}
                        </span>
                        <span>•</span>
                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {project.status}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-cyan-400 font-medium mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-2 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 hover:border-cyan-400 text-xs font-mono text-cyan-300 hover:text-white transition-all shadow-sm"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Architecture & Cryptographic Principles Box */}
                  {project.architectureNotes && (
                    <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-cyan-500/20 text-xs leading-relaxed">
                      <span className="text-cyan-300 font-mono font-bold block mb-1">
                        ARCHITECTURE & METHODOLOGY:
                      </span>
                      <p className="text-muted-foreground">{project.architectureNotes}</p>
                    </div>
                  )}

                  {/* Key Deliverables */}
                  <div className="mb-6">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                      Verified Deliverables & Features:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-cyan-400 mt-0.5">•</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technology Badges */}
                  <div className="pt-4 border-t border-cyan-500/15 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-950/90 text-cyan-200 border border-cyan-500/25 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Approachable Architecture Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 text-center relative overflow-hidden"
        >
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-cyan-400 mb-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>RIGOROUS ENGINEERING STANDARDS</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-2">
            Looking for Custom Software Engineering or Model Training?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto mb-6">
            All codebases are engineered with clean separation of concerns, defensive validation,
            type safety, and reproducible development standards.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/Shsrma"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-xs hover:border-cyan-400 hover:text-white transition-all flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>Explore github.com/Shsrma</span>
            </a>
            <a
              href="/contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-display font-bold text-xs shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] transition-all"
            >
              Discuss a Project ↗
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
