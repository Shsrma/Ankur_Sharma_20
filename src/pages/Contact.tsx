import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  Linkedin,
  Github,
  MessageSquare,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Clock,
  Sparkles,
  MapPin,
  Briefcase,
  HelpCircle,
  Phone,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE, PROFILE_LINKS } from '@/data/profile';
import {
  CONTACT_FORM_NAME,
  CONTACT_HONEYPOT_FIELD,
  submitContactForm,
} from '@/lib/contactForm';

interface FormData {
  name: string;
  email: string;
  intent: string;
  message: string;
}

interface FormError {
  field: string;
  message: string;
}

const INTENT_OPTIONS = [
  {
    id: 'hiring',
    label: '💼 Hiring / Opportunity',
    placeholder: 'Hi Ankur, we have an open role / internship that matches your skills in...',
  },
  {
    id: 'collaboration',
    label: '🤝 Project Collaboration',
    placeholder: 'Hello Ankur, I saw your work on SupportSphere AI and would love to collaborate on...',
  },
  {
    id: 'coffee',
    label: '☕ Quick Chat / Connect',
    placeholder: 'Hey Ankur, I came across your portfolio and wanted to connect and discuss...',
  },
  {
    id: 'general',
    label: '💡 General Inquiry',
    placeholder: 'Hi Ankur, I had a question regarding...',
  },
];

const FAQS = [
  {
    q: 'What types of roles are you looking for?',
    a: 'I am actively seeking Full-Stack Developer (React, Node.js, Laravel), Software Development Engineer (SDE), and AI/ML roles (Internships or Full-Time).',
  },
  {
    q: 'Are you open to remote work or relocation?',
    a: 'Yes! I am fully equipped for remote work across timezones and also open to on-site roles in major tech hubs (Bengaluru, NCR/Delhi, Pune, Jaipur, etc.).',
  },
  {
    q: 'How fast can I expect a response?',
    a: 'I typically reply to emails and messages within 12–24 hours. For urgent inquiries, reach out directly via WhatsApp or LinkedIn.',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    intent: 'hiring',
    message: INTENT_OPTIONS[0].placeholder,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<FormError[]>([]);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.contact.primaryEmail);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!', {
      description: PROFILE.contact.primaryEmail,
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleIntentChange = (intentId: string) => {
    const selected = INTENT_OPTIONS.find((opt) => opt.id === intentId);
    setFormData((prev) => ({
      ...prev,
      intent: intentId,
      message: selected ? selected.placeholder : prev.message,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => prev.filter((err) => err.field !== name));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side quick check
    const errors: FormError[] = [];
    if (!formData.name.trim()) {
      errors.push({ field: 'name', message: 'Please enter your name.' });
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.push({ field: 'email', message: 'Please enter a valid email address.' });
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      errors.push({ field: 'message', message: 'Please enter a message (at least 10 characters).' });
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      toast.error('Please check the highlighted fields');
      return;
    }

    setIsSubmitting(true);
    setFormErrors([]);
    setSubmitFailed(false);

    try {
      await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        intent: formData.intent,
        message: formData.message.trim(),
        [CONTACT_HONEYPOT_FIELD]: honeypot,
      });
      setIsSubmitted(true);
      toast.success('Message sent!', {
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setSubmitFailed(true);
      toast.error('Your message could not be sent', {
        description: `Please email me directly at ${PROFILE.contact.primaryEmail}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return formErrors.find((err) => err.field === fieldName)?.message;
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 cyber-grid-bg relative overflow-hidden">
      {/* Ambient Radial Glowing Pools */}
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto max-w-6xl">
        {/* Friendly Approachable Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>OPEN FOR OPPORTUNITIES & COLLABORATIONS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-foreground mb-3">
            Let's Start a Conversation
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Whether you have an internship or full-time opening, an exciting project in mind,
            or simply want to discuss tech, my inbox is always open.
          </p>
        </motion.div>

        {/* 1-CLICK INSTANT DIRECT CONNECT CHANNELS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {/* Channel 1: WhatsApp Direct */}
          <a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-emerald-500/30 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Fastest
                </span>
              </div>
              <h3 className="font-display font-bold text-foreground text-base">WhatsApp Chat</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Instant direct chat for quick questions or role inquiries.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
              <span>Send Message</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Channel 2: Direct Email */}
          <div className="glass-panel p-5 rounded-2xl border border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,229,255,0.3)] transition-all duration-300 group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 flex items-center gap-1"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <h3 className="font-display font-bold text-foreground text-base">Primary Email</h3>
              <p className="text-xs font-mono text-muted-foreground mt-1 truncate">
                {PROFILE.contact.primaryEmail}
              </p>
            </div>
            <a
              href={`mailto:${PROFILE.contact.primaryEmail}?subject=Project%20Inquiry%20/%20Opportunity`}
              className="mt-4 flex items-center gap-1.5 text-xs font-mono text-cyan-400 group-hover:translate-x-1 transition-transform"
            >
              <span>Compose Mail</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Channel 3: LinkedIn */}
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-blue-500/30 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-500/40 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-500/30">
                  Network
                </span>
              </div>
              <h3 className="font-display font-bold text-foreground text-base">LinkedIn Profile</h3>
              <p className="text-xs text-muted-foreground mt-1">
                View recommendations, connect, or send an InMail.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-blue-400 group-hover:translate-x-1 transition-transform">
              <span>Connect Now</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Channel 4: GitHub */}
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-purple-500/30 hover:border-purple-400 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30">
                  Codebase
                </span>
              </div>
              <h3 className="font-display font-bold text-foreground text-base">GitHub Repos</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Review source code, pull requests, and commit history.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-purple-400 group-hover:translate-x-1 transition-transform">
              <span>View Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        </motion.div>

        {/* TWO-COLUMN SECTION: Form + Reassurance / FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7 COLS: Approachable Message Form */}
          <motion.div
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-1">
                Send a Direct Note
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Drop your message below and I'll reply by email.
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Your message has been sent. I'll reply to the email address you gave.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setHoneypot('');
                    setFormData({
                      name: '',
                      email: '',
                      intent: 'hiring',
                      message: INTENT_OPTIONS[0].placeholder,
                    });
                  }}
                  className="mt-4 px-5 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 font-mono text-xs hover:border-cyan-400 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                name={CONTACT_FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot={CONTACT_HONEYPOT_FIELD}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value={CONTACT_FORM_NAME} />
                {/* Honeypot: hidden from people and screen readers; bots that fill it are rejected by Netlify. */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input
                      type="text"
                      name={CONTACT_HONEYPOT_FIELD}
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>

                {/* Intent Selector Chips */}
                <div>
                  <label className="block text-xs font-mono text-muted-foreground uppercase mb-2">
                    What would you like to discuss?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {INTENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleIntentChange(opt.id)}
                        className={`px-3 py-2 rounded-xl text-left text-xs font-mono transition-all border ${
                          formData.intent === opt.id
                            ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(0,229,255,0.3)] font-semibold'
                            : 'bg-slate-950/50 border-cyan-500/20 text-muted-foreground hover:border-cyan-500/40 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-muted-foreground uppercase mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors ${
                        getFieldError('name')
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400'
                      }`}
                    />
                    {getFieldError('name') && (
                      <span className="text-[11px] text-red-400 mt-1 block font-mono">
                        {getFieldError('name')}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted-foreground uppercase mb-1.5">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. alex@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors ${
                        getFieldError('email')
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-cyan-500/30 focus:border-cyan-400'
                      }`}
                    />
                    {getFieldError('email') && (
                      <span className="text-[11px] text-red-400 mt-1 block font-mono">
                        {getFieldError('email')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-mono text-muted-foreground uppercase">
                      Message
                    </label>
                    <span className="text-[10px] font-mono text-cyan-400/80">
                      Minimum 10 characters
                    </span>
                  </div>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/80 border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors leading-relaxed ${
                      getFieldError('message')
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-cyan-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {getFieldError('message') && (
                    <span className="text-[11px] text-red-400 mt-1 block font-mono">
                      {getFieldError('message')}
                    </span>
                  )}
                </div>

                {submitFailed && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-xl border border-red-500/40 bg-red-950/40 text-sm text-red-200"
                  >
                    <AlertTriangle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
                    <p>
                      Sorry, your message could not be sent. Please email me directly at{' '}
                      <a
                        href={`mailto:${PROFILE.contact.primaryEmail}`}
                        className="font-semibold text-red-100 underline underline-offset-2 hover:text-white"
                      >
                        {PROFILE.contact.primaryEmail}
                      </a>
                      .
                    </p>
                  </div>
                )}

                {/* Submit Button & Reassurance */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Typical reply: within 12–24h</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-display font-bold text-sm flex items-center justify-center gap-2 hover:from-cyan-400 hover:to-blue-500 shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* RIGHT 5 COLS: Approachable Info, Location, FAQs & Assurance */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            {/* Location & Status Card */}
            <div className="glass-panel p-6 rounded-3xl border border-cyan-500/25 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-sm">
                    Location & Availability
                  </h3>
                  <p className="text-xs text-muted-foreground">Rajasthan, India (IST / UTC+5:30)</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-muted-foreground leading-relaxed pt-2 border-t border-cyan-500/15">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Open to Remote positions worldwide with overlapping working hours.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Open to Relocation for high-impact software engineering roles.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>B.Tech CSE graduate (2022–2026) with 3 completed internships.</span>
                </div>
              </div>
            </div>

            {/* Privacy & Anti-Spam Guarantee */}
            <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground block mb-0.5">
                  100% Confidential Communication
                </span>
                Your email address and message contents are never shared, published, or stored in public tables.
              </div>
            </div>

            {/* Quick Collaboration FAQ */}
            <div className="glass-panel p-6 rounded-3xl border border-cyan-500/25 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <HelpCircle className="w-4 h-4" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/70 border border-cyan-500/15">
                    <h4 className="text-xs font-bold text-foreground mb-1">{faq.q}</h4>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
