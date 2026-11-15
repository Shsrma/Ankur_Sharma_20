import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  Building,
  CheckCircle,
  ArrowRight,
  FileText,
  ShieldCheck,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { EXPERIENCES, type InternshipExperience } from '@/data/experience';

const Experience = () => {
  const [filter, setFilter] = useState<'all' | 'Completed' | 'Upcoming'>('all');

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (filter === 'all') return true;
    return exp.status === filter;
  });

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
          <h1 className="section-title">Work & Internship Experience</h1>
          <p className="section-subtitle">
            Hands-on professional experience building real-world web applications and backend systems
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex justify-center gap-2 mb-12"
        >
          {[
            { id: 'all', label: 'All Internships (3)' },
            { id: 'Completed', label: 'Completed Internships (3)' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filter === btn.id
                  ? 'bg-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--glow-cyan)/0.4)]'
                  : 'glass-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-10">
          {filteredExperiences.map((exp: InternshipExperience, index: number) => (
            <motion.div
              key={exp.id}
              className="glass-card p-6 sm:p-8 border-primary/20 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {exp.status}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {exp.workMode}
                    </span>
                    {exp.credentialId && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-background/80 text-muted-foreground border border-border/40 font-mono">
                        ID: {exp.credentialId}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                    {exp.role}
                  </h2>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm mt-1">
                    <Building className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                  {exp.client && (
                    <p className="text-xs text-muted-foreground mt-1">
                      <strong className="text-foreground">Client/Product:</strong> {exp.client}
                    </p>
                  )}
                </div>

                <div className="flex flex-col md:items-end text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{exp.timeline}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{exp.location}</span>
                  </div>

                  {/* Certificate Link Button */}
                  {exp.certificatePdfUrl && (
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={exp.certificatePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 border border-primary/30 transition-colors font-medium shadow-sm"
                        title="View Official Certificate"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Deliverables / Production Projects */}
              {exp.deliverables && exp.deliverables.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-background/50 border border-border/40">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-primary mb-3 flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    Production Deliverables & Engineered Features
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {exp.deliverables.map((item, dIndex) => (
                      <div
                        key={dIndex}
                        className="p-3 rounded-lg bg-card/60 border border-border/30 text-xs"
                      >
                        <strong className="text-foreground font-semibold block mb-1">
                          {item.title}
                        </strong>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Responsibilities */}
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">
                  Responsibilities & Impact
                </h3>
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-border/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground font-medium mr-1">
                    Technologies:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-lg bg-background/60 text-foreground border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.verificationUrl && (
                  <a
                    href={exp.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Verify Company Profile <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to Projects */}
        <motion.div
          className="text-center mt-16 glass-card p-8 border-primary/20 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-bold mb-2">Want to see the code I wrote?</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-6">
            Review the full stack web applications and machine learning repositories I have built.
          </p>
          <Link to="/projects" className="primary-button inline-flex items-center gap-2 text-sm">
            <span>Explore Technical Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
