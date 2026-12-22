import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE, PROFILE_LINKS } from '@/data/profile';
import { NAV_LINKS } from '@/data/social-links';
import EmailList from '@/components/EmailList';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-border/50">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center top, hsl(var(--glow-cyan) / 0.15) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold"
                style={{ background: 'var(--gradient-primary)' }}
              >
                <span className="text-primary-foreground">A</span>
              </div>
              <span className="font-display font-semibold text-lg neon-text">
                {PROFILE.fullName.toUpperCase()}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {PROFILE.headline} building dependable digital products with modern tools.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-display font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-display font-semibold mb-4">Connect</h3>
            <div className="flex gap-3">
              {[
                {
                  url: PROFILE_LINKS.linkedin,
                  label: 'LinkedIn',
                  icon: Linkedin,
                  color: 'hsl(210, 100%, 50%)',
                },
                {
                  url: PROFILE_LINKS.github,
                  label: 'GitHub',
                  icon: Github,
                  color: 'hsl(0, 0%, 70%)',
                },
                {
                  url: `mailto:${PROFILE_LINKS.email}`,
                  label: 'Email',
                  icon: Mail,
                  color: 'hsl(0, 100%, 65%)',
                },
              ].map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: `0 0 20px ${social.color}60`,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
            <div className="mt-5">
              <EmailList />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} {PROFILE.fullName} (ankursharma-20). All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">{PROFILE.headline}</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
