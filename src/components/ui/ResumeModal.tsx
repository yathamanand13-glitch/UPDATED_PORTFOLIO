import { useEffect, useState } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PortfolioSnapshot } from '../../types/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  snapshot: PortfolioSnapshot;
}

export function ResumeModal({ isOpen, onClose, snapshot }: ResumeModalProps) {
  const [hasPdfDocument, setHasPdfDocument] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const {
    profile,
    stats,
    education,
    experience,
    projects,
    skills,
    certifications,
    achievements,
    leadership,
    siteConfig,
  } = snapshot;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const pdfUrl = siteConfig.assets.resumeDocumentUrl;
    if (!pdfUrl) {
      setHasPdfDocument(false);
      return;
    }

    let cancelled = false;
    fetch(pdfUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        setHasPdfDocument(
          res.ok && contentType.toLowerCase().includes('application/pdf'),
        );
      })
      .catch(() => {
        if (!cancelled) setHasPdfDocument(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, siteConfig.assets.resumeDocumentUrl]);

  const handleDownloadSummary = () => {
    const lines: string[] = [
      profile.fullName.toUpperCase(),
      `${profile.professionalTitle} | ${profile.contact.location}`,
      `Email: ${profile.contact.email} | Phone: ${profile.contact.phone}`,
      `GitHub: ${profile.contact.githubUrl}`,
      '',
      'PROFESSIONAL SUMMARY',
      ...profile.about.paragraphs,
      '',
      'EDUCATION',
      ...education.map(
        (edu) =>
          `- ${edu.qualification} | ${edu.institution} (${edu.period}) — ${edu.scoreLabel}: ${edu.scoreValue}`,
      ),
      '',
      'EXPERIENCE',
      ...experience.flatMap((exp) => [
        `${exp.role} — ${exp.organization} (${exp.duration})`,
        ...exp.responsibilities.map((r) => `  * ${r}`),
      ]),
      '',
      'PROJECTS',
      ...projects.flatMap((proj) => [
        `${proj.title} (${proj.category})${proj.status ? ` — ${proj.status}` : ''}`,
        `  ${proj.description}`,
        ...proj.features.map((f) => `  * ${f}`),
        ...(proj.githubUrl ? [`  GitHub: ${proj.githubUrl}`] : []),
      ]),
      '',
      'TECHNICAL SKILLS',
      ...skills.map(
        (cat) => `- ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`,
      ),
      '',
      'CERTIFICATIONS & JOB SIMULATIONS',
      ...certifications.map(
        (c) => `- ${c.title}${c.issuer ? ` — ${c.issuer}` : ''}`,
      ),
      '',
      'LEADERSHIP & COMMUNITY',
      ...leadership.map((l) => `- ${l.role}: ${l.description}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `- ${a.title}`),
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yatham_Anand_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl max-h-[88vh] flex flex-col border border-[#FEEDCA]/20 bg-[#171311] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#FEEDCA]/10 pb-5 shrink-0">
              <div className="flex items-center gap-3">
                <FileText
                  className="h-5 w-5 text-[#FF2400] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-xl font-semibold text-[#FEEDCA]"
                  >
                    {profile.fullName} — Resume Overview
                  </h3>
                  <p className="text-xs text-[#C7BBAA]">
                    {profile.professionalTitle} · {profile.contact.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FEEDCA]/15 text-[#C7BBAA] transition-colors duration-150 hover:border-[#FF4F00] hover:text-[#FEEDCA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 overflow-y-auto space-y-5 pr-1 text-sm text-[#C7BBAA]">
              {profile.about.paragraphs[0] && (
                <p className="leading-relaxed text-[#FEEDCA]/90">
                  {profile.about.paragraphs[0]}
                </p>
              )}

              <div className="grid grid-cols-3 gap-4 border-y border-[#FEEDCA]/10 py-4">
                {stats.map((stat) => (
                  <div key={stat.id}>
                    <div className="font-mono-tabular text-lg font-semibold text-[#FEEDCA]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#C7BBAA]">{stat.label}</div>
                  </div>
                ))}
              </div>

              {experience.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#FF4F00]">
                    Internship
                  </p>
                  {experience.map((exp) => (
                    <p key={exp.id} className="text-sm text-[#FEEDCA]">
                      {exp.role} · {exp.organization}{' '}
                      <span className="font-mono-tabular text-xs text-[#C7BBAA]">
                        ({exp.duration})
                      </span>
                    </p>
                  ))}
                </div>
              )}

              {education.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.12em] uppercase text-[#FF4F00]">
                    Education
                  </p>
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm"
                    >
                      <span className="text-[#FEEDCA]">
                        {edu.qualification} — {edu.institution}
                      </span>
                      <span className="font-mono-tabular text-[#C7BBAA]">
                        {edu.period} · {edu.scoreValue}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#FEEDCA]/10 pt-5 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] border border-[#FEEDCA]/20 px-4 py-2 text-xs font-medium text-[#C7BBAA] transition-colors duration-150 hover:border-[#FEEDCA]/40 hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
              >
                Close
              </button>

              {hasPdfDocument ? (
                <a
                  href={siteConfig.assets.resumeDocumentUrl}
                  download={siteConfig.assets.resumeDownloadFileName}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#FF2400] px-5 py-2 text-xs font-semibold text-[#FEEDCA] transition-colors duration-150 hover:bg-[#FF4F00] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Resume PDF
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#FF2400] px-5 py-2 text-xs font-semibold text-[#FEEDCA] transition-colors duration-150 hover:bg-[#FF4F00] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Resume Summary
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
