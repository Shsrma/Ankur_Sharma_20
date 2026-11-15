import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Database,
  ExternalLink,
  GitBranch,
  Github,
  Linkedin,
  Star,
  Users,
  Sparkles,
  Flame,
  Code2,
  CheckCircle2,
  BookOpen,
  Calendar,
  MessageSquare,
  ShieldCheck,
  FolderGit2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE_LINKS } from '@/data/profile';
import { fetchPublicRepositories, type GitHubRepositorySummary } from '@/lib/github';

// Fallback verified flagship repositories for instant display even when API is rate-limited
const VERIFIED_FEATURED_REPOS: GitHubRepositorySummary[] = [
  {
    id: 101,
    name: 'SupportSphere-AI',
    html_url: 'https://github.com/Shsrma/SupportSphere-AI',
    description:
      'AI-powered intelligent customer support system leveraging Natural Language Processing (NLP) for automated conversation workflows.',
    language: 'Python',
    stargazers_count: 5,
    forks_count: 2,
    updated_at: '2026-03-15T10:00:00Z',
  },
  {
    id: 102,
    name: 'Credit-Card-Fraud-Detection-System',
    html_url: 'https://github.com/Shsrma',
    description:
      'High-precision machine learning fraud detection pipeline featuring SMOTE class balancing, anomaly detection, and MySQL logging.',
    language: 'Python',
    stargazers_count: 4,
    forks_count: 1,
    updated_at: '2026-02-20T12:00:00Z',
  },
  {
    id: 103,
    name: 'Hybrid-Blockchain-Cloud-Storage',
    html_url: 'https://github.com/Shsrma',
    description:
      'Decentralized tamper-evident file storage architecture using SHA-256 chunk hashing and blockchain immutability validation.',
    language: 'Python',
    stargazers_count: 3,
    forks_count: 1,
    updated_at: '2026-01-25T14:30:00Z',
  },
  {
    id: 104,
    name: 'ankur-s-cyber-canvas',
    html_url: 'https://github.com/Shsrma/ankur-s-cyber-canvas',
    description:
      'Smart Professional Portfolio 2.0 with cyber-glassmorphism styling, 3D concentric tech arsenal reactor, and three-state theme switcher.',
    language: 'TypeScript',
    stargazers_count: 6,
    forks_count: 3,
    updated_at: '2026-04-10T08:15:00Z',
  },
];

const MILESTONES = [
  {
    date: 'May 2026 – Aug 2026',
    title: 'Software Development Intern',
    org: 'Peri Technologies Pvt Ltd (New Delhi)',
    desc: 'Shipped production features with PHP, Laravel, React, and AWS for Canadian client GoDirect Inc.',
    badge: 'Production Engineering',
  },
  {
    date: 'Jan 2026 – Apr 2026',
    title: 'MERN Stack Developer Intern',
    org: 'SkillFied Mentor (Remote)',
    desc: 'Built full-stack React and Express.js REST APIs with MongoDB and JWT authentication.',
    badge: 'Full Stack',
  },
  {
    date: 'Jun 2024 – Jul 2024',
    title: 'Web Developer Intern',
    org: 'InternPe (Jaipur, India)',
    desc: 'Engineered responsive frontend UI modules, client-side validation, and cross-browser consistency.',
    badge: 'Frontend',
  },
];

const Activity = () => {
  const [repositories, setRepositories] = useState<GitHubRepositorySummary[]>(VERIFIED_FEATURED_REPOS);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'github' | 'kaggle' | 'milestones'>('all');

  useEffect(() => {
    let isMounted = true;

    const loadRepositories = async () => {
      try {
        const data = await fetchPublicRepositories(PROFILE_LINKS.githubUser, 6);
        if (isMounted && data && data.length > 0) {
          setRepositories(data);
        }
      } catch (error) {
        console.error('GitHub repo fetch failed, using verified portfolio records:', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadRepositories();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      {/* Ambient Radial Glowing Pools */}
      <div className="absolute top-24 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-6xl">
        {/* Friendly Hero Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Flame className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>OPEN SOURCE & ENGINEERING PULSE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-foreground mb-3">
            Activity & Continuous Learning
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            A transparent window into my open-source code contributions, machine learning experiments,
            and professional engineering milestones.
          </p>
        </motion.div>

        {/* Quick Highlights / Approachable Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 text-center flex flex-col items-center justify-center">
            <span className="text-2xl sm:text-3xl font-display font-black text-cyan-400">3</span>
            <span className="text-xs font-mono text-muted-foreground mt-1">
              Production Internships
            </span>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 text-center flex flex-col items-center justify-center">
            <span className="text-2xl sm:text-3xl font-display font-black text-sky-400">6+</span>
            <span className="text-xs font-mono text-muted-foreground mt-1">
              Flagship Projects
            </span>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 text-center flex flex-col items-center justify-center">
            <span className="text-2xl sm:text-3xl font-display font-black text-emerald-400">8</span>
            <span className="text-xs font-mono text-muted-foreground mt-1">
              Industry Certifications
            </span>
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 text-center flex flex-col items-center justify-center">
            <span className="text-2xl sm:text-3xl font-display font-black text-purple-400">7.56</span>
            <span className="text-xs font-mono text-muted-foreground mt-1">
              CGPA (VGU B.Tech CSE)
            </span>
          </div>
        </motion.div>

        {/* Approachable "What I'm Working On Right Now" Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 mb-12 relative overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
          style={{
            background:
              'linear-gradient(135deg, rgba(8, 24, 55, 0.8) 0%, rgba(2, 6, 23, 0.95) 100%)',
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>CURRENT ENGINEERING FOCUS // ACTIVE OBJECTIVE</span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-foreground">
                Building Intelligent Full-Stack Systems & Applied ML Pipelines
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Currently diving deeper into scalable microservices with React & Node.js, fine-tuning
                machine learning algorithms for predictive accuracy, and exploring modern cloud architectures.
                Always excited to collaborate on open-source initiatives and explore new opportunities.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-display font-bold text-xs flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]"
              >
                <Github className="w-4 h-4" />
                <span>Follow on GitHub</span>
              </a>
              <Link
                to="/contact"
                className="px-4 py-2.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 hover:border-cyan-400 hover:text-white transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Let's Talk</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-cyan-500/20">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Highlights' },
              { id: 'github', label: 'GitHub Repositories' },
              { id: 'kaggle', label: 'Kaggle & Data Science' },
              { id: 'milestones', label: 'Career Milestones' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                    : 'bg-slate-950/50 hover:bg-slate-900 text-muted-foreground hover:text-white border border-border/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-cyan-400/80 hidden sm:inline">
            Status: Active & Synced
          </span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT 7 COLS: GitHub Repositories & Open Source */}
          {(activeTab === 'all' || activeTab === 'github') && (
            <motion.div
              className={`${activeTab === 'all' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
                    <FolderGit2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Public Repositories & Code
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Featured codebases from github.com/Shsrma
                    </p>
                  </div>
                </div>

                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-cyan-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>@{PROFILE_LINKS.githubUser}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repositories.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel p-4 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(0,229,255,0.25)] transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <span className="font-display font-bold text-sm text-foreground group-hover:text-cyan-300 transition-colors truncate">
                          {repo.name}
                        </span>
                        {repo.language && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 shrink-0">
                            {repo.language}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-3 mb-3 leading-relaxed">
                        {repo.description || 'Public project repository'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground border-t border-cyan-500/15 pt-2.5 mt-2">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-cyan-300">
                          <Star className="w-3 h-3" /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitBranch className="w-3 h-3" /> {repo.forks_count}
                        </span>
                      </div>
                      <span className="group-hover:translate-x-1 transition-transform text-cyan-400">
                        View ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          )}

          {/* RIGHT 5 COLS: Kaggle & Professional Milestones */}
          {(activeTab === 'all' || activeTab === 'kaggle' || activeTab === 'milestones') && (
            <motion.div
              className={`${activeTab === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-6`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {/* Kaggle Data Science Card */}
              {(activeTab === 'all' || activeTab === 'kaggle') && (
                <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-blue-950/80 border border-blue-500/30 text-blue-400">
                        <Database className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-foreground">
                          Kaggle ML Notebooks
                        </h3>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          @{PROFILE_LINKS.kaggleUser}
                        </span>
                      </div>
                    </div>
                    <a
                      href={PROFILE_LINKS.kaggle}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-blue-400 hover:text-white flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-blue-500/20 hover:border-blue-400/50 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-foreground">
                          Disease Prediction Modeling
                        </span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300">
                          Notebook
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Supervised multi-class healthcare classification with symptom mapping and evaluation metrics.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/70 border border-blue-500/20 hover:border-blue-400/50 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-foreground">
                          Credit Card Fraud EDA & SMOTE
                        </span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300">
                          Analysis
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Transaction pattern anomaly detection tackling severe 99.8% class imbalance.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Career Milestones */}
              {(activeTab === 'all' || activeTab === 'milestones') && (
                <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/30 text-purple-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-foreground">
                          Recent Milestones
                        </h3>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          Industry & Academic Progress
                        </span>
                      </div>
                    </div>
                    <Link
                      to="/experience"
                      className="text-xs font-mono text-purple-400 hover:text-white flex items-center gap-1"
                    >
                      <span>Timeline</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {MILESTONES.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-950/70 border border-purple-500/20 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-foreground">{item.title}</span>
                          <span className="text-[9px] font-mono text-cyan-300">{item.date}</span>
                        </div>
                        <div className="text-[11px] font-mono text-purple-300">{item.org}</div>
                        <p className="text-[11px] text-muted-foreground leading-normal">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Bottom Approachable CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 text-center relative overflow-hidden"
        >
          <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-2">
            Interested in Collaborating or Reviewing Code?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto mb-6">
            Whether you are recruiting for a developer role, looking for a project partner, or
            simply want to exchange ideas, I am always open to meaningful connections.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-display font-bold text-xs shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] transition-all"
            >
              Get In Touch ↗
            </Link>
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-slate-950/80 border border-blue-500/40 text-blue-300 font-mono text-xs hover:border-blue-400 hover:text-white transition-all flex items-center gap-2"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>Connect on LinkedIn</span>
            </a>
            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-xs hover:border-cyan-400 hover:text-white transition-all flex items-center gap-2"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Explore GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Activity;
