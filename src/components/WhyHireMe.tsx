import { motion } from 'framer-motion';
import { CheckCircle, Clock, Users, Award, Target, Zap, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE_LINKS } from '@/data/profile';

const WhyHireMe = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: 'Full Stack Engineering',
      description:
        'Hands-on experience building full-stack applications with MongoDB, Express.js, React.js, Node.js, and TypeScript.',
      color: 'text-green-500',
    },
    {
      icon: Target,
      title: 'Core CS Foundations',
      description:
        'Solid grounding in Data Structures, Algorithms, DBMS, Operating Systems, and Object-Oriented System Design.',
      color: 'text-blue-500',
    },
    {
      icon: Zap,
      title: 'AI & Data Science',
      description:
        'Practical experience implementing machine learning classifiers, anomaly detection, and data preprocessing pipelines.',
      color: 'text-purple-500',
    },
    {
      icon: Award,
      title: 'Continuous Learner',
      description:
        'Holder of 8 certifications, including IBM Cyber Security, Coursera data analytics courses, and NPTEL Elite certificates from IIT Bombay and IIT Kharagpur.',
      color: 'text-yellow-500',
    },
    {
      icon: Clock,
      title: 'Agile & Collaborative',
      description:
        'Experience across remote and on-site internships, delivering features with Git version control and prompt communication.',
      color: 'text-cyan-500',
    },
    {
      icon: Users,
      title: 'Security-Minded Developer',
      description:
        'Focus on secure authentication (JWT), defensive input validation, cryptographic hashing, and safe session handling.',
      color: 'text-red-500',
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Why Work With Me?</h2>
          <p className="section-subtitle">
            Reliable engineering, disciplined problem-solving, and practical development skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="glass-card p-6 border-primary/10 hover:border-primary/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl bg-background/50 ${benefit.color} group-hover:scale-110 transition-transform`}
                >
                  <benefit.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="glass-card p-8 border-primary/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Looking for a Dedicated Software Engineer?</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I am actively seeking software engineering, full-stack developer, and AI/ML entry-level
              or internship opportunities. Let's discuss how my skills can contribute to your team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="primary-button gap-2">
                <Mail className="w-4 h-4" />
                Get in Touch
              </Link>
              <a
                href={PROFILE_LINKS.resume}
                download={PROFILE_LINKS.resumeDownloadName}
                className="magnetic-button gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyHireMe;
