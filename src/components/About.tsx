import { MapPin } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface AboutProps {
  index: string;
  surface: 'primary' | 'secondary';
  profile: ProfileData;
}

export function About({ index, surface, profile }: AboutProps) {
  return (
    <SectionContainer
      id="about"
      index={index}
      title="About Me"
      subtitle="Background, engineering focus, and technical direction."
      surface={surface}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <Reveal className="lg:col-span-5 space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-medium leading-snug text-[#FEEDCA]">
            {profile.about.headline}
          </h3>

          <div className="flex items-center gap-2.5 text-sm text-[#C7BBAA]">
            <MapPin
              className="h-4 w-4 shrink-0 text-[#FF2400]"
              aria-hidden="true"
            />
            <span>{profile.contact.location}</span>
          </div>

          <div className="border-t border-[#FEEDCA]/10 pt-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#FF4F00] mb-3">
              Areas of Interest
            </p>
            <ul className="space-y-2.5 text-sm text-[#C7BBAA]">
              {profile.about.focusAreas.map((area, idx) => (
                <li
                  key={area}
                  className="flex items-center justify-between border-b border-[#FEEDCA]/10 pb-2.5"
                >
                  <span className="text-[#FEEDCA]/90">{area}</span>
                  <span className="font-mono-tabular text-xs text-[#C7BBAA]/70">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-8 lg:p-10 space-y-5">
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-relaxed text-[#C7BBAA]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
