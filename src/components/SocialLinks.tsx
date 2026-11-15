import { motion } from 'framer-motion';
import { SOCIAL_LINKS } from '@/data/social-links';

interface SocialLinksProps {
  variant?: 'default' | 'expanded';
}

const SocialLinks = ({ variant = 'default' }: SocialLinksProps) => {
  return (
    <div className={`flex ${variant === 'expanded' ? 'gap-4' : 'gap-3'}`}>
      {SOCIAL_LINKS.map((link, index) => {
        const Icon = link.icon;

        return (
          <motion.a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative flex items-center justify-center rounded-xl transition-all duration-300 ${
              variant === 'expanded' ? 'w-12 h-12' : 'w-10 h-10'
            }`}
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--glass-border)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              scale: 1.15,
              y: -5,
            }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={(e) => {
              const target = e.currentTarget as HTMLElement;
              target.style.background = link.color;
              target.style.boxShadow = `0 0 30px ${link.color}80, 0 0 60px ${link.color}40`;
              target.style.borderColor = link.color;
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget as HTMLElement;
              target.style.background = 'var(--glass-bg)';
              target.style.boxShadow = 'none';
              target.style.borderColor = 'var(--glass-border)';
            }}
            aria-label={link.label}
          >
            <span className="text-foreground transition-colors duration-300">
              <Icon className="w-5 h-5" />
            </span>
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
