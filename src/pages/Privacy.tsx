import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Mail, CheckCircle } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const Privacy = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="section-title">Privacy Policy</h1>
          <p className="section-subtitle">
            Commitment to visitor confidentiality, secure communications, and transparent data handling
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-8 sm:p-10 border-primary/20 space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <section>
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground">
              <Lock className="w-5 h-5 text-primary" /> 1. Contact Form & Confidentiality
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              When you submit an inquiry through this portfolio website (including your name, email,
              optional phone number, and message), the information is transmitted securely and
              delivered strictly to Ankur Sharma's private professional inboxes (
              <span className="text-primary font-mono">{PROFILE.contact.primaryEmail}</span> /{' '}
              <span className="text-primary font-mono">{PROFILE.contact.alternateEmail}</span>).
            </p>
            <div className="mt-3 p-4 rounded-xl bg-background/50 border border-border/50 text-xs text-muted-foreground">
              <strong className="text-foreground">Confidentiality Guarantee:</strong> Contact form
              messages are strictly private. They are never published publicly, sold, or shared
              with third-party marketing services.
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground">
              <Eye className="w-5 h-5 text-primary" /> 2. Local Storage & Preferences
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This portfolio uses browser <code className="text-xs bg-muted px-1.5 py-0.5 rounded">localStorage</code> solely to remember your preferred visual theme (Dark or Light mode). No tracking cookies or advertising pixels are placed on your device.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground">
              <Shield className="w-5 h-5 text-primary" /> 3. External Links
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This site includes links to external services such as GitHub, LinkedIn, Kaggle, WhatsApp, and Coursera. Clicking these links will direct you to those respective external platforms, each of which operates under its own privacy policy.
            </p>
          </section>

          <section className="pt-6 border-t border-border/30">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground">
              <Mail className="w-5 h-5 text-primary" /> 4. Inquiries & Contact
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              For any questions or privacy concerns regarding this portfolio, please reach out directly:
            </p>
            <div className="mt-3 text-xs sm:text-sm font-mono text-primary">
              <a href={`mailto:${PROFILE.contact.primaryEmail}`} className="hover:underline">
                {PROFILE.contact.primaryEmail}
              </a>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
