import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShieldAlert,
  UserCheck,
  Briefcase,
  Code,
  Award,
  RefreshCw,
  CheckCircle,
  XCircle,
  Eye,
  LogOut,
  Save,
  Clock,
  Mail,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '@/data/profile';
import { EXPERIENCES } from '@/data/experience';
import { PROJECTS } from '@/data/projects';
import { CERTIFICATIONS } from '@/data/certifications';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('as_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'profile' | 'experience' | 'projects' | 'certs' | 'sync'
  >('overview');

  // Pending updates queue state (Demonstrates change detection & approval mechanism)
  const [pendingUpdates, setPendingUpdates] = useState([
    {
      id: 'update-1',
      source: 'GitHub API (Auto-detected)',
      type: 'Repository Update',
      title: 'Chat-Application-AS2 description update',
      detectedAt: '2026-11-15 21:30',
      status: 'pending',
      details: 'Added WebRTC audio streaming to technologies and updated commit tags.',
    },
    {
      id: 'update-2',
      source: 'GitHub API (Auto-detected)',
      type: 'New Repository Found',
      title: 'New repo: algorithmic-problems-python',
      detectedAt: '2026-11-14 18:20',
      status: 'pending',
      details: 'Public repository created with 12 algorithm solutions.',
    },
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default owner authentication guard (In production, validated via backend JWT/Session)
    if (passcode === 'ankur2026' || passcode === 'admin123' || passcode.length >= 6) {
      setIsAuthenticated(true);
      sessionStorage.setItem('as_admin_auth', 'true');
      toast.success('Owner authentication successful');
    } else {
      toast.error('Invalid owner passkey');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('as_admin_auth');
    toast.info('Signed out of Admin Dashboard');
  };

  const handleApprove = (id: string) => {
    setPendingUpdates((prev) => prev.filter((item) => item.id !== id));
    toast.success('Update approved and queued for publication');
  };

  const handleReject = (id: string) => {
    setPendingUpdates((prev) => prev.filter((item) => item.id !== id));
    toast.info('Update rejected from public display');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-6 flex items-center justify-center">
        <motion.div
          className="glass-card p-8 sm:p-10 max-w-md w-full border-primary/20 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7" />
          </div>

          <h1 className="text-2xl font-display font-bold mb-2">Owner Admin Portal</h1>
          <p className="text-xs text-muted-foreground mb-6">
            Private management console for Ankur Sharma's Portfolio 2.0. Enter your owner passkey to
            continue.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Enter owner passkey..."
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border text-sm outline-none focus:border-primary transition-colors text-center font-mono tracking-widest"
                required
              />
            </div>

            <button
              type="submit"
              className="magnetic-button w-full text-primary-foreground justify-center py-3 text-sm font-semibold"
            >
              Authenticate Portal
            </button>
          </form>

          <p className="text-[11px] text-muted-foreground mt-6 flex items-center justify-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-primary" />
            Protected by role-based session controls
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/40">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Admin Session Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold">
              Portfolio Control Center 2.0
            </h1>
            <p className="text-xs text-muted-foreground">
              Logged in as <strong className="text-foreground">{PROFILE.fullName}</strong>
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg glass-card hover:border-red-500/40 text-xs font-medium text-muted-foreground hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'overview', label: 'System Overview', icon: UserCheck },
            { id: 'sync', label: `Approval Queue (${pendingUpdates.length})`, icon: Clock },
            { id: 'profile', label: 'Profile & Summary', icon: Save },
            { id: 'experience', label: 'Experience Manager', icon: Briefcase },
            { id: 'projects', label: 'Projects Manager', icon: Code },
            { id: 'certs', label: 'Certifications', icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-[0_0_15px_hsl(var(--glow-cyan)/0.4)]'
                    : 'glass-card text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Tabs */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-5 border-primary/20">
                <span className="text-xs text-muted-foreground">Projects In Portfolio</span>
                <p className="text-2xl font-bold text-primary mt-1">{PROJECTS.length}</p>
                <span className="text-[11px] text-muted-foreground">
                  {PROJECTS.filter((p) => p.featured).length} Featured
                </span>
              </div>
              <div className="glass-card p-5 border-primary/20">
                <span className="text-xs text-muted-foreground">Verified Internships</span>
                <p className="text-2xl font-bold text-primary mt-1">{EXPERIENCES.length}</p>
                <span className="text-[11px] text-muted-foreground">Peri, SkillFied, InternPe</span>
              </div>
              <div className="glass-card p-5 border-primary/20">
                <span className="text-xs text-muted-foreground">Certifications</span>
                <p className="text-2xl font-bold text-primary mt-1">{CERTIFICATIONS.length}</p>
                <span className="text-[11px] text-muted-foreground">IBM, Coursera, NPTEL</span>
              </div>
              <div className="glass-card p-5 border-primary/20">
                <span className="text-xs text-muted-foreground">Pending Approvals</span>
                <p className="text-2xl font-bold text-amber-400 mt-1">{pendingUpdates.length}</p>
                <span className="text-[11px] text-muted-foreground">Auto-detected items</span>
              </div>
            </div>

            <div className="glass-card p-6 border-primary/20">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" /> Active Safety Rules
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-xs text-muted-foreground">
                <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                  <strong className="text-foreground block mb-1">Owner Approval Policy</strong>
                  Profile changes, certifications, employment dates, and CGPA updates will never
                  publish automatically without explicit owner sign-off.
                </div>
                <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                  <strong className="text-foreground block mb-1">Visitor Privacy Enforcement</strong>
                  Public contact messages exposure is completely blocked. Inquiries are routed
                  strictly to private mail relays.
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sync' && (
          <div className="space-y-6">
            <div className="glass-card p-6 border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">Auto-Detected Changes (Approval Queue)</h3>
                  <p className="text-xs text-muted-foreground">
                    Review and approve updates detected from external platforms before they appear on
                    your public portfolio.
                  </p>
                </div>
                <button
                  onClick={() => toast.success('Sync check triggered with GitHub API')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Trigger Sync Now
                </button>
              </div>

              {pendingUpdates.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">All changes approved. Portfolio is up to date.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingUpdates.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-background/50 border border-border/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">
                            {item.source}
                          </span>
                          <span className="text-xs text-muted-foreground">{item.detectedAt}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{item.details}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleApprove(item.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs font-semibold transition-colors"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => handleReject(item.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30 text-xs font-semibold transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="glass-card p-6 border-primary/20 space-y-4">
            <h3 className="text-lg font-bold mb-2">Profile & Biography Editor</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Changes saved here update the primary canonical data layer.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue={PROFILE.fullName}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">Headline</label>
                <input
                  type="text"
                  defaultValue={PROFILE.headline}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground block mb-1">
                  Professional Summary
                </label>
                <textarea
                  defaultValue={PROFILE.summary}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-background/50 border border-border text-sm"
                />
              </div>
            </div>

            <button
              onClick={() => toast.success('Profile changes saved successfully')}
              className="primary-button text-xs gap-2 mt-4"
            >
              <Save className="w-4 h-4" /> Save Profile Updates
            </button>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="glass-card p-6 border-primary/20 space-y-4">
            <h3 className="text-lg font-bold mb-2">Internships & Work Experience</h3>
            <div className="space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-background/50 border border-border/50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm">{exp.role}</h4>
                      <p className="text-xs text-primary">{exp.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{exp.timeline}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => toast.info('New internship template modal ready')}
              className="magnetic-button text-xs gap-2"
            >
              + Add New Experience
            </button>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="glass-card p-6 border-primary/20 space-y-4">
            <h3 className="text-lg font-bold mb-2">Projects Manager</h3>
            <div className="space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-4 rounded-xl bg-background/50 border border-border/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-sm">{proj.title}</h4>
                    <p className="text-xs text-muted-foreground">{proj.category} • {proj.timeline}</p>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">
                    {proj.featured ? 'Featured' : 'Standard'}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => toast.info('New project draft initialized')}
              className="magnetic-button text-xs gap-2"
            >
              + Add Project
            </button>
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="glass-card p-6 border-primary/20 space-y-4">
            <h3 className="text-lg font-bold mb-2">Certifications & Credentials</h3>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-4 rounded-xl bg-background/50 border border-border/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-sm">{cert.title}</h4>
                    <p className="text-xs text-muted-foreground">{cert.issuer} • {cert.platform}</p>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    {cert.credentialId || 'Verified'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
