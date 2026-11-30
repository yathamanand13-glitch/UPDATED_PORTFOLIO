import type { LeadershipEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface LeadershipProps {
  index: string;
  surface: 'primary' | 'secondary';
  entries: LeadershipEntry[];
}

export function Leadership({ index, surface, entries }: LeadershipProps) {
  return (
    <SectionContainer
      id="leadership"
      index={index}
      title="Leadership & Community"
      subtitle="Student representation, event volunteering, and community outreach."
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible leadership entries configured.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {entries.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between border-t-2 border-[#FEEDCA]/20 pt-6 transition-colors duration-200 hover:border-[#FF2400]">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C7BBAA]">
                    <span className="font-mono-tabular text-[#FF2400]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#E34234] text-right">
                      {[item.context, item.period].filter(Boolean).join(' · ')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#FEEDCA] transition-colors duration-150 group-hover:text-[#FF4F00]">
                    {item.role}
                  </h3>
                </div>

                {item.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#C7BBAA]">
                    {item.description}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </SectionContainer>
  );
}
