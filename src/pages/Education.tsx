import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, CheckCircle, Download } from 'lucide-react';
import { PROFILE, PROFILE_LINKS } from '@/data/profile';

const Education = () => {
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
          <h1 className="section-title">Academic Background</h1>
          <p className="section-subtitle">
            Formal education, academic achievements, and core coursework
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="space-y-8">
          {PROFILE.education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className="glass-card p-6 sm:p-8 border-primary/20 hover:border-primary/40 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--gradient-primary)' }}
                  >
                    {edu.gradeType === 'CGPA' ? (
                      <GraduationCap className="w-6 h-6 text-primary-foreground" />
                    ) : (
                      <BookOpen className="w-6 h-6 text-primary-foreground" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                      {edu.degree}
                    </h2>
                    <p className="text-sm text-primary font-medium mt-0.5">{edu.institution}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-1">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground font-medium">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{edu.timeline}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs sm:text-sm font-semibold">
                    <Award className="w-4 h-4" />
                    <span>
                      {edu.gradeType}: {edu.grade}
                    </span>
                  </div>
                </div>
              </div>

              {edu.highlights && (
                <div className="pt-4 border-t border-border/30">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">
                    Coursework & Key Academic Focus
                  </h3>
                  <ul className="space-y-2">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Academic Coursework Box */}
        <motion.div
          className="glass-card p-6 sm:p-8 border-primary/20 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Curriculum Coursework Completed
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-muted-foreground">
            {[
              'Data Structures & Algorithms',
              'Object-Oriented Programming (OOP)',
              'Database Management Systems (DBMS)',
              'Operating Systems',
              'Computer Networks',
              'Software Engineering',
              'Theory of Computation',
              'Machine Learning Principles',
              'Network & Cyber Security',
            ].map((course) => (
              <div
                key={course}
                className="p-3 rounded-lg bg-background/50 border border-border/40 text-xs sm:text-sm"
              >
                {course}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Download Resume Box */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <a
            href={PROFILE_LINKS.resume}
            download={PROFILE_LINKS.resumeDownloadName}
            className="magnetic-button text-primary-foreground gap-2 inline-flex"
          >
            <Download className="w-4 h-4" />
            Download Complete Academic Resume (PDF)
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;
