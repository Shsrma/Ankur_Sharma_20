import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Code2, Database, Layout, Brain, Wrench, Binary, Search, Layers, Sparkles, ArrowLeft, ShieldCheck } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory, type SkillItem } from '@/data/skills';
import OrbitalTechStack from '@/components/OrbitalTechStack';

const iconMap: Record<string, any> = {
  languages: Code2,
  web: Layout,
  databases: Database,
  ml: Brain,
  tools: Wrench,
  exposure: Layers,
  core: Binary,
  security: ShieldCheck,
};

// Map proficiency to representative progress percentages matching DevPortfolio style
const getSkillProgress = (skill: SkillItem) => {
  if (skill.proficiency === 'Advanced') return 90;
  if (skill.proficiency === 'Proficient') return 82;
  return 68;
};

const Skills = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = SKILL_CATEGORIES.filter((category) => {
    if (selectedCategory !== 'all' && category.id !== selectedCategory) {
      return false;
    }
    return true;
  })
    .map((cat) => {
      if (!searchQuery) return cat;
      const filteredSkills = cat.skills.filter((s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, skills: filteredSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      {/* Ambient Radial Glowing Pools */}
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-6xl">
        {/* Top Navigation & Back Action Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-cyan-500/20">
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
            className="group px-4 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/40 hover:border-cyan-300 text-cyan-300 hover:text-white flex items-center gap-2 text-xs font-mono transition-all shadow-[0_0_15px_rgba(0,229,255,0.25)] hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] active:scale-95"
            title="Return to previous screen"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-wider">RETURN TO DASHBOARD</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400/80">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>[ SYSTEM // TECH ARSENAL V2.0 ]</span>
          </div>
        </div>

        {/* Header (Matching Image 2: DevPortfolio) */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>MY EXPERTISE & ARSENAL</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-foreground mb-3">
            Skills & Technologies
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            A transparent inventory of languages, frameworks, AI/ML tools, and core computer science
            fundamentals verified through production internships and projects.
          </p>
        </motion.div>

        {/* Holographic 3D Tech Arsenal Command Hub (Matching Images 5, 6 & 7) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <OrbitalTechStack />
        </motion.div>

        {/* Filter Tabs & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="glass-panel p-4 rounded-2xl mb-12 flex flex-col md:flex-row items-center justify-between gap-4 border border-cyan-500/20"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                selectedCategory === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                  : 'bg-slate-950/50 hover:bg-slate-900 text-muted-foreground hover:text-white border border-border/40'
              }`}
            >
              All Skills
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                    : 'bg-slate-950/50 hover:bg-slate-900 text-muted-foreground hover:text-white border border-border/40'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-1.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-200 placeholder:text-muted-foreground outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
        </motion.div>

        {/* Skills Cards Grid (Matching Image 2: Skills & Technologies Card Layout) */}
        <div className="space-y-12">
          {filteredCategories.map((category: SkillCategory, catIndex: number) => {
            const Icon = iconMap[category.id] || Code2;

            return (
              <div key={category.id} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-foreground">
                      {category.title}
                    </h2>
                    <p className="text-xs text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.skills.map((skill: SkillItem, sIndex: number) => {
                    const progress = getSkillProgress(skill);

                    return (
                      <motion.div
                        key={skill.name}
                        className="glass-panel p-5 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.2)] flex flex-col justify-between group"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: sIndex * 0.04 }}
                        whileHover={{ y: -3 }}
                      >
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-display font-bold text-sm text-foreground group-hover:text-cyan-300 transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                              {skill.proficiency || 'Proficient'}
                            </span>
                          </div>
                          {skill.description && (
                            <p className="text-xs text-muted-foreground line-clamp-2 mb-2 font-sans">
                              {skill.description}
                            </p>
                          )}
                          {skill.verifiedIn && (
                            <div className="flex items-center gap-1 text-[10px] font-mono text-cyan-400/90 truncate">
                              <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span className="truncate">{skill.verifiedIn}</span>
                            </div>
                          )}
                        </div>

                        {/* Progress Bar (Matching Image 2) */}
                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-muted-foreground mb-1.5">
                            <span>Proficiency</span>
                            <span className="text-cyan-300 font-bold">{progress}%</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-900 border border-cyan-500/20 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 shadow-[0_0_10px_#00e5ff]"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 0.1 }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Skills;
