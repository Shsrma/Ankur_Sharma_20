import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, Briefcase, Code, Award, BookOpen } from 'lucide-react';
import profileImage from '@/assets/profile.jpeg';
import OrbitalTechStack from '@/components/OrbitalTechStack';
import WhyHireMe from '@/components/WhyHireMe';
import { PROFILE } from '@/data/profile';
import { EXPERIENCES } from '@/data/experience';

const About = () => {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            My educational background, internships, and core technical proficiencies
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {[
            { label: 'Education', value: '2022 – 2026', icon: GraduationCap },
            { label: 'Academic CGPA', value: '7.56 / 10', icon: Award },
            { label: 'Internships', value: '3 Organizations', icon: Briefcase },
            { label: 'Technical Projects', value: '7 Systems', icon: Code },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-card p-6 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <div className="text-xl md:text-2xl font-bold neon-text">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bio Section */}
        <motion.div
          className="glass-card p-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="grid md:grid-cols-[1fr_2fr_1fr] gap-8 items-center">
            {/* Profile Picture */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/20 shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]">
                <img
                  src={profileImage}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4 neon-text">Professional Summary</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I am a graduate of Vivekananda Global University, Jaipur, with a B.Tech in Computer
                Science and Engineering (2022–2026) and a CGPA of 7.56/10. My focus spans Full Stack Web
                Development (MERN Stack), Machine Learning, and secure software architectures.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through completed software engineering internships at Peri Technologies Pvt Ltd, SkillFied
                Mentor, and InternPe, I have developed a disciplined approach to full-stack architecture,
                RESTful API integration, production e-commerce deliverables, and responsive cross-platform interfaces.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4 neon-text">Core Competencies</h2>
              <div className="space-y-3">
                {[
                  'Data Structures & Algorithms',
                  'Object-Oriented Programming (OOP)',
                  'Database Management Systems',
                  'REST API Architecture',
                  'Operating Systems & Networks',
                  'Applied Machine Learning',
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: 'var(--gradient-primary)' }}
                    />
                    <span className="text-sm text-muted-foreground">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h2 className="text-3xl font-display font-bold text-center mb-4 neon-text">
            Tech Arsenal
          </h2>
          <p className="text-center text-muted-foreground mb-8">
            Technologies, libraries, and tools I command
          </p>
          <OrbitalTechStack />
        </motion.div>

        {/* Timeline (Experience & Education) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h2 className="text-3xl font-display font-bold text-center mb-12 neon-text">
            Experience & Academic Journey
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Internships */}
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.15 }}
              >
                <div className="glass-card p-6 ml-4 border-primary/20">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'var(--gradient-primary)' }}
                    >
                      <Briefcase className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 text-primary" />
                          {exp.timeline}
                        </div>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {exp.status}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4" />
                        {exp.company} • {exp.location} ({exp.workMode})
                      </div>
                      <ul className="space-y-1.5 text-sm text-muted-foreground mb-3">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-primary" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-0.5 rounded bg-muted/50 text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Academic Journey */}
            {PROFILE.education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                className="timeline-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.15 }}
              >
                <div className="glass-card p-6 ml-4 border-secondary/20">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background:
                          'linear-gradient(135deg, hsl(var(--glow-violet)), hsl(var(--glow-cyan)))',
                      }}
                    >
                      {edu.gradeType === 'CGPA' ? (
                        <GraduationCap className="w-6 h-6 text-primary-foreground" />
                      ) : (
                        <BookOpen className="w-6 h-6 text-primary-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 text-secondary" />
                          {edu.timeline}
                        </div>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-semibold">
                          {edu.grade}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold">{edu.degree}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4" />
                        {edu.institution}, {edu.location}
                      </div>
                      {edu.highlights && (
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {edu.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-secondary" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Why Work With Me Section */}
      <WhyHireMe />
    </div>
  );
};

export default About;
