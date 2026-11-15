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
} from 'lucide-react';
import { PROFILE_LINKS } from '@/data/profile';
import { fetchPublicRepositories, type GitHubRepositorySummary } from '@/lib/github';

const Activity = () => {
  const [repositories, setRepositories] = useState<GitHubRepositorySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadRepositories = async () => {
      try {
        const data = await fetchPublicRepositories(PROFILE_LINKS.githubUser, 3);
        if (isMounted) {
          setRepositories(data);
        }
      } catch (error) {
        console.error('GitHub repo fetch failed:', error);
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
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Online Activity & Presence</h1>
          <p className="section-subtitle">
            A glimpse into my professional and open-source contributions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
                <Github className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold">GitHub</h2>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  @{PROFILE_LINKS.githubUser} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex-1 flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-foreground/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-foreground/10" />

              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-primary" /> Recent Repositories
              </h3>

              <div className="space-y-4 flex-1">
                {loading ? (
                  <div className="text-sm text-muted-foreground">Loading public GitHub activity...</div>
                ) : repositories.length === 0 ? (
                  <div className="text-sm text-muted-foreground">
                    GitHub public metadata is temporarily unavailable.
                  </div>
                ) : (
                  repositories.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2 gap-3">
                        <span className="text-sm font-medium text-primary">{repo.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(repo.updated_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {repo.description ?? 'Public project repository'}
                      </p>
                      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3" /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitBranch className="w-3 h-3" /> {repo.forks_count}
                        </span>
                      </div>
                    </a>
                  ))
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 flex justify-between text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4" /> Public metadata
                </span>
                <span className="flex items-center gap-1">
                  <Github className="w-4 h-4" /> GitHub API
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">LinkedIn</h2>
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:underline flex items-center gap-1"
                >
                  Connect <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex-1 flex flex-col group relative overflow-hidden border-blue-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-blue-500/10" />

              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" /> Professional Updates
              </h3>

              <div className="space-y-4 flex-1">
                <div className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-blue-500/30 transition-colors">
                  <p className="text-sm text-muted-foreground mb-3">
                    Building practical experience across full-stack development, AI/ML research,
                    backend systems, and modern web applications.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-blue-500/30 transition-colors">
                  <p className="text-sm text-muted-foreground italic text-center py-4">
                    “Constantly learning and sharing my journey in tech, web development, and data
                    science.”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-500">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Kaggle</h2>
                <a
                  href={PROFILE_LINKS.kaggle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cyan-500 hover:underline flex items-center gap-1"
                >
                  @{PROFILE_LINKS.kaggleUser} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex-1 flex flex-col group relative overflow-hidden border-cyan-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-cyan-500/10" />

              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Database className="w-5 h-5 text-cyan-500" /> Data Science Journey
              </h3>

              <div className="space-y-4 flex-1">
                <div className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-cyan-500/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-cyan-500">Disease Prediction Model</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
                      Notebook
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Developed a predictive model leveraging healthcare datasets to identify early
                    symptoms and support diagnosis workflows.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-cyan-500/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-cyan-500">Credit Card Fraud Detection</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
                      Dataset
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Analyzed transaction patterns using machine learning algorithms to detect and
                    classify fraudulent activities.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 flex justify-between items-center">
                <a
                  href={PROFILE_LINKS.kaggle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cyan-500 hover:text-cyan-400 flex items-center gap-2 transition-colors"
                >
                  View full profile <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Activity;
