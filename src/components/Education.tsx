import type { EducationEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface EducationProps {
  index: string;
  surface: 'primary' | 'secondary';
  entries: EducationEntry[];
}

export function Education({ index, surface, entries }: EducationProps) {
  const spineNodeBg = surface === 'secondary' ? 'bg-[#101010]' : 'bg-[#000000]';

  return (
    <SectionContainer
      id="education"
      index={index}
      title="Education"
      subtitle="Academic progression and foundational qualifications."
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible education entries configured.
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
                <article className="relative bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-8 transition-colors duration-200 hover:border-[#FF4F00]/40">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[37px] top-8 h-3 w-3 border border-[#FF2400] ${spineNodeBg}`}
                  />

                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 text-xs text-[#C7BBAA]">
                        <span className="font-mono-tabular text-[#FF2400]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {item.period && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {item.period}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FEEDCA]">
                        {item.qualification}
                      </h3>

                      <p className="text-sm sm:text-base text-[#C7BBAA]">
                        {item.institution}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="pt-2 space-y-1.5 text-sm text-[#C7BBAA]/90">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-baseline gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono-tabular text-xs text-[#E34234]"
                              >
                                —
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="md:text-right shrink-0 border-t md:border-t-0 border-[#FEEDCA]/10 pt-3 md:pt-0">
                      <span className="block text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/75">
                        {item.scoreLabel}
                      </span>
                      <span className="font-mono-tabular text-xl font-semibold text-[#FEEDCA]">
                        {item.scoreValue}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </SectionContainer>
  );
}
