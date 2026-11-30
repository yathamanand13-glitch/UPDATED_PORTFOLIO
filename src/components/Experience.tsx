import type { ExperienceEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface ExperienceProps {
  index: string;
  surface: 'primary' | 'secondary';
  entries: ExperienceEntry[];
}

export function Experience({ index, surface, entries }: ExperienceProps) {
  const spineNodeBg = surface === 'secondary' ? 'bg-[#101010]' : 'bg-[#000000]';

  return (
    <SectionContainer
      id="experience"
      index={index}
      title="Professional Experience"
      subtitle="Internship exposure across cloud architecture and Salesforce CRM."
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible experience entries configured.
        </p>
      ) : (
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[5px] sm:left-[9px] top-2 bottom-2 w-px bg-[#FEEDCA]/15"
          />

          <div className="space-y-8">
            {entries.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="relative bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-8 lg:p-10">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[37px] top-8 h-3 w-3 border border-[#FF2400] ${spineNodeBg}`}
                  />

                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-3 border-b border-[#FEEDCA]/10 pb-6">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#C7BBAA]">
                        <span className="font-mono-tabular text-[#FF2400]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#FF4F00]">
                          {item.employmentType}
                        </span>
                        {item.location && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.location}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FEEDCA]">
                        {item.role}
                      </h3>
                    </div>

                    <p className="font-mono-tabular text-xs sm:text-sm text-[#C7BBAA] shrink-0">
                      {item.duration}
                    </p>
                  </div>

                  {item.responsibilities.length > 0 && (
                    <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-[#C7BBAA]">
                      {item.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-baseline gap-3 border-b border-[#FEEDCA]/[0.07] pb-3.5 last:border-b-0 last:pb-0 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono-tabular text-xs text-[#FF4F00] shrink-0"
                          >
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <p className="mt-5 border-t border-[#FEEDCA]/10 pt-4 font-mono-tabular text-xs text-[#C7BBAA]/85">
                      {item.technologies.join(' · ')}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </SectionContainer>
  );
}
