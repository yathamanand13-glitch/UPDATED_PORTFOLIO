import type { AchievementEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface AchievementsProps {
  index: string;
  surface: 'primary' | 'secondary';
  entries: AchievementEntry[];
}

export function Achievements({ index, surface, entries }: AchievementsProps) {
  return (
    <SectionContainer
      id="achievements"
      index={index}
      title="Achievements"
      subtitle="Competitive programming, hackathons, and technical participation."
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible achievement entries configured.
        </p>
      ) : (
        <div className="divide-y divide-[#FEEDCA]/10 border-y border-[#FEEDCA]/10">
          {entries.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
                <div className="md:col-span-4 flex flex-wrap items-center gap-3">
                  <span className="font-mono-tabular text-xs text-[#FF2400]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-[#C7BBAA]/50">
                    ·
                  </span>
                  <span className="text-xs tracking-[0.08em] uppercase text-[#E34234]">
                    {item.type}
                  </span>
                  {item.date && (
                    <>
                      <span aria-hidden="true" className="text-[#C7BBAA]/50">
                        ·
                      </span>
                      <span className="font-mono-tabular text-xs text-[#C7BBAA]">
                        {item.date}
                      </span>
                    </>
                  )}
                </div>

                <div className="md:col-span-8 space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FEEDCA]">
                    {item.title}
                  </h3>
                  {item.organization && (
                    <p className="text-xs text-[#C7BBAA]/85">
                      {item.organization}
                    </p>
                  )}
                  {item.description && (
                    <p className="text-sm leading-relaxed text-[#C7BBAA]">
                      {item.description}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </SectionContainer>
  );
}
