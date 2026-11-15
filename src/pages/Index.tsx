import Hero from '@/components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code,
  Award,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  Layers,
  GraduationCap,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SKILL_CATEGORIES } from '@/data/skills';
import { CERTIFICATIONS } from '@/data/certifications';

const Index = () => {
  // Highlight top 4 projects for the DevPortfolio selected projects section
  const selectedProjects = PROJECTS.slice(0, 4);

  // Pick prominent skills for the home page preview
  const featuredSkills = [
    { name: 'Python', level: 'Advanced', progress: 92, category: 'AI/ML & Core' },
    { name: 'React.js', level: 'Advanced', progress: 90, category: 'Frontend' },
    { name: 'Node.js', level: 'Proficient', progress: 85, category: 'Backend' },
    { name: 'MySQL / SQL', level: 'Proficient', progress: 86, category: 'Databases' },
    { name: 'MongoDB', level: 'Proficient', progress: 82, category: 'Databases' },
    { name: 'Scikit-learn', level: 'Proficient', progress: 80, category: 'Machine Learning' },
  ];

  return (
    <div className="min-h-screen cyber-grid-bg relative overflow-hidden">
      {/* Hero Section (Matching Image 2: DevPortfolio) */}
      <Hero />

      {/* Skills & Technologies Section (Matching Image 2) */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>MY EXPERTISE</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black text-foreground tracking-tight">
                Skills & Technologies
              </h2>
            </div>

            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-cyan-400 hover:text-cyan-200 transition-colors group"
            >
              <span>View All Skills</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass-panel p-4 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -3 }}
              >
                <div>
                  <span className="text-[10px] font-mono text-cyan-400/80 block mb-1">
                    {skill.category}
                  </span>
                  <h3 className="font-display font-bold text-sm text-foreground mb-1">
                    {skill.name}
                  </h3>
                  <span className="text-[10px] text-muted-foreground">{skill.level}</span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-[10px] font-mono text-cyan-300 mb-1">
                    <span>Proficiency</span>
                    <span>{skill.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-cyan-500/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_8px_#00e5ff]"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects Section (Matching Image 2: Selected Projects) */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-2">
                <Code className="w-3.5 h-3.5 text-cyan-400" />
                <span>FEATURED WORK</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-black text-foreground tracking-tight">
                Selected Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-cyan-400 hover:text-cyan-200 transition-colors group"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {selectedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="glass-panel p-5 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.2)] flex flex-col justify-between group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div>
                  {/* Project Image Frame */}
                  <div className="w-full h-36 rounded-xl overflow-hidden mb-4 border border-cyan-500/20 bg-slate-950/70 relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    {project.category}
                  </span>

                  <h3 className="font-display font-bold text-base text-foreground mt-2 mb-1.5 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-cyan-500/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1 max-w-[150px]">
                    {project.technologies.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white transition-colors"
                    title="View Source"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hexagonal Suit & Credential Archive Teaser */}
      <section className="py-16 px-4 sm:px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-[0_0_50px_rgba(0,229,255,0.15)]">
            <div className="hud-bracket absolute inset-0 pointer-events-none rounded-3xl" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>COMMAND DEXTER0 // HUD ARCHIVE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-foreground mb-2">
                Suit & Credential Library
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
                Inspect 11 authenticated credentials in the futuristic hexagonal sci-fi HUD library,
                featuring completion certificates from Peri Technologies, SkillFied Mentor, InternPe,
                Duke University, UIUC, IBM, and NPTEL.
              </p>
            </div>

            <Link
              to="/certifications"
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all hover:scale-105 shrink-0"
            >
              <span>Open Suit Library</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* "Let's build something Amazing together" Banner (Matching Image 2) */}
      <section className="py-20 px-4 sm:px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2">
                Let's build something
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground">
                Amazing together 🚀
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-lg leading-relaxed">
                I'm always open to discussing new software engineering roles, full-stack web
                applications, and AI/ML project opportunities.
              </p>
            </div>

            <Link
              to="/contact"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wide flex items-center gap-2 shadow-[0_0_30px_rgba(0,229,255,0.5)] transition-all hover:scale-105 shrink-0"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
