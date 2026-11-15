import { motion } from 'framer-motion';
import { Trophy, Star, Calendar, ExternalLink, GitBranch, Award } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/certifications';
import { PROFILE_LINKS } from '@/data/profile';

const Achievements = () => {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Achievements & Milestones</h1>
          <p className="section-subtitle">
            Hackathon participation, open-source development, and technical recognition
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              className="glass-card p-6 sm:p-8 border-secondary/20 hover:border-secondary/50 transition-all duration-300 flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-semibold">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <Calendar className="w-3.5 h-3.5 text-secondary" />
                    <span>{item.timeline}</span>
                  </div>
                </div>

                <h2 className="text-xl font-display font-bold text-foreground mb-3">
                  {item.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/30">
                <ul className="space-y-2">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Star className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Contribution Callout */}
        <motion.div
          className="glass-card p-8 border-primary/20 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto mb-4">
            <GitBranch className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Active Open-Source Builder</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Review my public repositories, commit patterns, and project architectures on GitHub.
          </p>
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-button text-primary-foreground gap-2 inline-flex"
          >
            <span>View GitHub Activity</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Achievements;
