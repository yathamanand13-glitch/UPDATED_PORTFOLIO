import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionContainerProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  surface?: 'primary' | 'secondary';
  children: ReactNode;
}

export function SectionContainer({
  id,
  index,
  title,
  subtitle,
  surface = 'primary',
  children,
}: SectionContainerProps) {
  const bgClass =
    surface === 'secondary' ? 'bg-[#101010]' : 'bg-[#000000]';

  return (
    <section
      id={id}
      className={`${bgClass} border-t border-[#FEEDCA]/10 scroll-mt-16 py-20 md:py-28`}
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <header className="mb-12 md:mb-16 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end border-b border-[#FEEDCA]/10 pb-8">
            <div className="md:col-span-7 flex items-baseline gap-4">
              <span className="font-mono-tabular text-sm font-medium text-[#FF2400] tracking-wider shrink-0">
                {index}.
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FEEDCA]">
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className="md:col-span-5 text-sm sm:text-base text-[#C7BBAA] leading-relaxed md:text-right">
                {subtitle}
              </p>
            )}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
