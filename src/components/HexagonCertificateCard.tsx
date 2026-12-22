import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  FileText,
  ShieldCheck,
  Award,
  Sparkles,
  Maximize2,
  X,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import type { CertificationItem } from '@/data/certifications';
import { useHideBottomNav } from '@/lib/bottomNavVisibility';

interface HexagonCertificateCardProps {
  cert: CertificationItem;
  index: number;
}

export const HexagonCertificateCard: React.FC<HexagonCertificateCardProps> = ({
  cert,
  index,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useHideBottomNav(isModalOpen);
  const [copied, setCopied] = useState(false);

  // Derive an emblem acronym / icon representation for the central badge
  const getBadgeEmblem = () => {
    if (cert.platform === 'IBM Developer Skills Network' || cert.issuer.includes('IBM')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-2xl tracking-widest text-cyan-400 drop-shadow-[0_0_12px_rgba(0,229,255,0.8)]">
            IBM
          </span>
          <span className="text-[9px] uppercase tracking-wider text-cyan-300/80 font-mono">
            SECURITY
          </span>
        </div>
      );
    }
    if (cert.issuer.includes('Duke')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-xl text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
            DUKE
          </span>
          <span className="text-[9px] uppercase tracking-wider text-blue-300/80 font-mono">
            MATH DEPT
          </span>
        </div>
      );
    }
    if (cert.issuer.includes('Illinois')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-3xl text-orange-400 drop-shadow-[0_0_12px_rgba(249,115,22,0.8)]">
            I
          </span>
          <span className="text-[9px] uppercase tracking-wider text-orange-300/80 font-mono">
            UIUC CS
          </span>
        </div>
      );
    }
    if (cert.issuer.includes('Peri')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-xl text-purple-400 drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]">
            PERI
          </span>
          <span className="text-[9px] uppercase tracking-wider text-purple-300/80 font-mono">
            LARAVEL / RN
          </span>
        </div>
      );
    }
    if (cert.issuer.includes('SkillFied')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-xl text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.8)]">
            MERN
          </span>
          <span className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-mono">
            SKILLFIED
          </span>
        </div>
      );
    }
    if (cert.issuer.includes('InternPe')) {
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-black text-xl text-cyan-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]">
            WEB
          </span>
          <span className="text-[9px] uppercase tracking-wider text-cyan-200/80 font-mono">
            INTERNPE
          </span>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center">
        <Award className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_12px_rgba(234,179,8,0.8)]" />
        <span className="text-[9px] uppercase tracking-wider text-yellow-200/80 font-mono">
          NPTEL
        </span>
      </div>
    );
  };

  const copyCredentialId = () => {
    if (!cert.credentialId) return;
    navigator.clipboard.writeText(cert.credentialId);
    setCopied(true);
    toast.success(`Copied Credential ID: ${cert.credentialId}`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Sci-Fi Hexagonal HUD Card (Matching Image 1: Suit Library) */}
      <motion.div
        className="relative group cursor-pointer"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, duration: 0.5 }}
        onClick={() => setIsModalOpen(true)}
      >
        {/* Outer Glow Halo */}
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-sky-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

        <div className="hex-hud-card p-5 sm:p-6 flex flex-col justify-between h-[360px] relative z-10">
          {/* Top Sci-Fi Header Tag */}
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400/80 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>COLLECTION // {cert.platform === 'Internship' ? 'WORK-EXP' : 'ACADEMIC'}</span>
            </div>

            {/* Red / Cyan 'N' (New / Verified) Beacon */}
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                TOP SECRET
              </span>
              <span className="w-4 h-4 rounded-full bg-red-600/90 text-white text-[10px] font-bold flex items-center justify-center shadow-[0_0_8px_rgba(239,68,68,0.8)]">
                N
              </span>
            </div>
          </div>

          {/* Central Hexagon Shield with Glowing Insignia */}
          <div className="my-auto flex flex-col items-center justify-center py-4">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
              {/* Outer Glowing Hexagon Frame */}
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full text-cyan-500/30 group-hover:text-cyan-400 transition-colors duration-300 filter drop-shadow-[0_0_12px_rgba(0,229,255,0.4)]"
              >
                <polygon
                  points="50 3, 93 25, 93 75, 50 97, 7 75, 7 25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <polygon
                  points="50 9, 87 28, 87 72, 50 91, 13 72, 13 28"
                  fill="rgba(8, 20, 48, 0.6)"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 2"
                />
              </svg>

              {/* Insignia / Center Logo */}
              <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                {getBadgeEmblem()}
              </div>
            </div>

            {/* Certificate Title */}
            <h3 className="font-display font-bold text-sm sm:text-base text-center mt-3 text-foreground group-hover:text-cyan-300 transition-colors line-clamp-2 px-2 uppercase tracking-wide">
              {cert.title}
            </h3>

            {/* Issuer Name */}
            <p className="text-xs text-cyan-400/70 font-mono text-center mt-1 truncate max-w-[220px]">
              {cert.issuer}
            </p>
          </div>

          {/* Bottom HUD Metadata & Counter Tag */}
          <div className="border-t border-cyan-500/20 pt-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider">
                [{cert.credentialId ? cert.credentialId.slice(0, 12) : 'VERIFIED 2026'}]
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsModalOpen(true);
                  }}
                  className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-200 border border-cyan-500/30 text-xs font-mono flex items-center gap-1 transition-all"
                  title="Inspect Credential"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>VIEW</span>
                </button>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1 rounded bg-muted/40 hover:bg-cyan-500/20 text-muted-foreground hover:text-cyan-300 border border-border/40 transition-colors"
                    title="External Verification Link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Futuristic Sci-Fi Inspection Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border-2 border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,229,255,0.25)]"
            >
              {/* Corner HUD Brackets */}
              <div className="hud-bracket absolute inset-0 pointer-events-none rounded-2xl" />

              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      OFFICIAL CLEARANCE // VERIFIED CREDENTIAL
                    </div>
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                      {cert.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl bg-muted/30 hover:bg-red-500/20 hover:text-red-400 text-muted-foreground border border-border/50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid: Preview & Details */}
              <div className="grid md:grid-cols-2 gap-6 items-start">
                {/* Left: Document View / Embed */}
                <div className="rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-950/80 p-2 relative group min-h-[300px] flex items-center justify-center">
                  {cert.certificatePdfUrl ? (
                    cert.certificatePdfUrl.endsWith('.jpg') ||
                    cert.certificatePdfUrl.endsWith('.png') ? (
                      <img
                        src={cert.certificatePdfUrl}
                        alt={cert.title}
                        className="w-full h-auto max-h-[400px] object-contain rounded-lg"
                      />
                    ) : (
                      <iframe
                        src={cert.certificatePdfUrl}
                        title={cert.title}
                        className="w-full h-[380px] rounded-lg border-0"
                      />
                    )
                  ) : (
                    <div className="text-center p-8">
                      <Award className="w-16 h-16 text-cyan-400 mx-auto mb-3 opacity-60" />
                      <p className="text-sm text-muted-foreground">
                        Verified Academic Record on File
                      </p>
                    </div>
                  )}
                </div>

                {/* Right: Metadata & Actions */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/20 space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Issuing Authority:</span>
                      <strong className="text-cyan-300">{cert.issuer}</strong>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Issuance Date:</span>
                      <strong className="text-foreground">{cert.issueDate}</strong>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Platform:</span>
                      <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-[11px] font-mono">
                        {cert.platform}
                      </span>
                    </div>

                    {cert.credentialId && (
                      <div className="pt-2 border-t border-border/30 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Credential ID:</span>
                        <div className="flex items-center gap-1.5 font-mono text-cyan-300">
                          <span>{cert.credentialId}</span>
                          <button
                            type="button"
                            onClick={copyCredentialId}
                            className="p-1 hover:text-white"
                            title="Copy Credential ID"
                          >
                            {copied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                      Description & Scope
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                      Validated Competencies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-border/30 flex flex-wrap gap-3">
                    {cert.certificatePdfUrl && (
                      <a
                        href={cert.certificatePdfUrl}
                        download
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Certificate</span>
                      </a>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-4 rounded-xl glass-panel hover:border-cyan-400 text-cyan-300 hover:text-white font-medium text-xs sm:text-sm flex items-center gap-2 transition-all"
                      >
                        <span>Verify on Issuer</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
