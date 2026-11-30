import { useState } from 'react';
import { Award, ExternalLink, ShieldCheck, Terminal } from 'lucide-react';
import type { CertificationEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface CertificationsProps {
  index: string;
  surface: 'primary' | 'secondary';
  entries: CertificationEntry[];
}

function getCertIcon(category: CertificationEntry['category']) {
  if (category === 'Job Simulation') return Terminal;
  if (category === 'Workshop') return ShieldCheck;
  return Award;
}

export function Certifications({
  index,
  surface,
  entries,
}: CertificationsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <SectionContainer
      id="certifications"
      index={index}
      title="Certifications & Simulations"
      subtitle="Verified coursework, industry simulations, and technical workshops."
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible certifications configured.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map((cert, idx) => {
            const Icon = getCertIcon(cert.category);
            return (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <article className="group flex h-full flex-col justify-between bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4F00]/50">
                  <div>
                    {cert.certificateImageUrl && !failedImages[cert.id] && (
                      <div className="mb-4 aspect-[4/3] w-full overflow-hidden border border-[#FEEDCA]/10 bg-[#101010]">
                        <img
                          src={cert.certificateImageUrl}
                          alt={`${cert.title} certificate`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cert.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 text-xs text-[#C7BBAA]">
                      <div className="flex items-center gap-2">
                        <Icon
                          className="h-3.5 w-3.5 text-[#FF2400]"
                          aria-hidden="true"
                        />
                        <span className="font-mono-tabular text-[#FF2400]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="font-mono-tabular text-[#C7BBAA]/80">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#FEEDCA] transition-colors duration-150 group-hover:text-[#FF4F00]">
                      {cert.title}
                    </h3>

                    {(cert.issuer || cert.issueDate) && (
                      <p className="mt-2 text-sm text-[#E34234]">
                        {[cert.issuer, cert.issueDate]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>

                  {cert.credentialId ||
                  cert.certificateImageUrl ||
                  cert.verificationUrl ? (
                    <div className="mt-6 border-t border-[#FEEDCA]/10 pt-4 flex flex-wrap items-center justify-between gap-3">
                      {cert.credentialId && (
                        <span className="font-mono-tabular text-xs text-[#C7BBAA]/80">
                          ID: {cert.credentialId}
                        </span>
                      )}
                      {cert.certificateImageUrl && (
                        <a
                          href={cert.certificateImageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#C7BBAA] hover:text-[#FEEDCA] transition-colors"
                        >
                          View Certificate
                        </a>
                      )}
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FEEDCA] hover:text-[#FF4F00] transition-colors"
                        >
                          <span>Verify</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="mt-6 border-t border-[#FEEDCA]/10 pt-3.5 flex items-center justify-between text-xs text-[#C7BBAA]/65">
                      <span>{cert.issuer ? cert.issuer : 'Participation'}</span>
                      <span className="font-mono-tabular">Verified Record</span>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </SectionContainer>
  );
}
