import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Eye, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { HeroStat, ProfileData } from '../types/portfolio';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  profile: ProfileData;
  stats: HeroStat[];
  portraitUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  exploreTargetId?: string;
  nextSectionId?: string;
  enableResumeModal: boolean;
  onOpenResume: () => void;
}

export function Hero({
  profile,
  stats,
  portraitUrl,
  resumeUrl,
  resumeFileName,
  exploreTargetId,
  nextSectionId,
  enableResumeModal,
  onOpenResume,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const textReveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  const portraitReveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.985 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          duration: 0.65,
          delay: 0.12,
          ease: [0.16, 1, 0.3, 1] as const,
        },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#000000] pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-16 md:pb-20"
    >
      {/* Subtle Ambient & Architectural Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FEEDCA 1px, transparent 1px), linear-gradient(to bottom, #FEEDCA 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
        />

        <div
          className="absolute right-[-8%] top-[4%] h-[400px] w-[400px] sm:h-[520px] sm:w-[520px] rounded-full opacity-35 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 79, 0, 0.55) 0%, rgba(227, 66, 52, 0.3) 40%, rgba(255, 36, 0, 0.16) 62%, rgba(0, 0, 0, 0) 78%)',
          }}
        />

        <div className="absolute left-0 top-[28%] h-px w-[130%] -rotate-12 bg-gradient-to-r from-transparent via-[#FEEDCA]/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-stretch">
          {/* Left Side: Introductory Typography */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 lg:py-6">
            <div>
              <motion.p
                {...textReveal(0)}
                className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#FF4F00]"
              >
                {profile.greeting}
              </motion.p>

              <motion.h1
                {...textReveal(0.05)}
                className="mt-3 sm:mt-4 font-display text-[2.65rem] sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] font-bold leading-[0.95] tracking-[-0.03em] text-[#FEEDCA]"
              >
                <span className="block">{profile.firstName}</span>
                <span className="block text-[#FEEDCA]">{profile.lastName}</span>
              </motion.h1>

              <motion.p
                {...textReveal(0.1)}
                className="mt-4 sm:mt-5 font-display text-lg sm:text-2xl font-medium tracking-tight text-[#FEEDCA]/90"
              >
                {profile.professionalTitle}
              </motion.p>

              <motion.p
                {...textReveal(0.15)}
                className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#C7BBAA]"
              >
                {profile.tagline}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                {...textReveal(0.2)}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                {exploreTargetId && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(exploreTargetId)}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 bg-[#FF2400] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:bg-[#FF4F00] whitespace-nowrap shrink-0"
                  >
                    <span>Explore My Work</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}

                <a
                  href={resumeUrl}
                  download={resumeFileName}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-[#FEEDCA]/25 bg-[#101010] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:border-[#FF4F00] whitespace-nowrap shrink-0"
                >
                  <Download
                    className="h-4 w-4 text-[#E34234] transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </a>

                {enableResumeModal && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 py-2 text-xs font-medium tracking-[0.1em] uppercase text-[#C7BBAA] transition-colors duration-150 hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#FF4F00]" aria-hidden="true" />
                    <span>Preview CV</span>
                  </button>
                )}
              </motion.div>
            </div>

            {/* BUILD / LEARN / GROW Visual Triad */}
            <motion.div
              {...textReveal(0.25)}
              className="mt-8 sm:mt-10 lg:mt-12 pt-5 sm:pt-6 border-t border-[#FEEDCA]/10 flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 text-xs tracking-[0.2em] uppercase text-[#C7BBAA]">
                {profile.ethos.map((word, idx) => (
                  <span
                    key={word}
                    className="inline-flex items-center gap-3.5 sm:gap-4"
                  >
                    <span
                      className={
                        idx === 0 ? 'text-[#FEEDCA] font-medium' : undefined
                      }
                    >
                      {word}
                    </span>
                    {idx < profile.ethos.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[#FF2400]/60"
                      />
                    )}
                  </span>
                ))}
              </div>
              <span className="text-xs text-[#C7BBAA]/75">
                {profile.interests.join(' · ')}
              </span>
            </motion.div>
          </div>

          {/* Right Side: Single-Occurrence Transparent Cutout Portrait with Cinematic Rim Blending */}
          <motion.div
            {...portraitReveal}
            className="lg:col-span-5 flex items-end justify-center"
          >
            <div className="relative flex w-full h-[360px] sm:h-[440px] lg:h-[560px] items-end justify-center overflow-hidden border-b border-[#FEEDCA]/15 bg-[#000000]">
              {/* Controlled #FF4F00 / #E34234 / #FF2400 Rim Aura Behind Subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 52% 38%, rgba(255, 79, 0, 0.28) 0%, rgba(227, 66, 52, 0.16) 36%, rgba(255, 36, 0, 0.08) 54%, rgba(0, 0, 0, 0) 74%)',
                }}
              />

              {/* Subtle Architectural Circular Lighting Element Behind Head/Shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[10%] h-[250px] w-[250px] sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px] rounded-full border border-[#FF4F00]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[15%] h-[200px] w-[200px] sm:h-[250px] sm:w-[250px] lg:h-[290px] lg:w-[290px] rounded-full border border-[#E34234]/15"
              />

              {/* Architectural Corner Crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-2 z-20 h-3 w-3 border-l border-t border-[#FF4F00]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 z-20 h-3 w-3 border-r border-t border-[#FF4F00]/75"
              />

              {!imageError && portraitUrl ? (
                <img
                  src={portraitUrl}
                  alt={profile.portraitAlt}
                  width={760}
                  height={1145}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_0_26px_rgba(255,79,0,0.18)]"
                />
              ) : (
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 bg-[#171311] p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center border border-[#FF4F00]/40 text-[#FF4F00]">
                    <User className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-medium text-[#FEEDCA]">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-[#C7BBAA]">
                    {profile.professionalTitle}
                  </p>
                </div>
              )}

              {/* Smooth Bottom Scrim Dissolve into Black Canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent"
              />

              {/* Subtle Editorial Base Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between px-3 py-3 text-xs text-[#C7BBAA]">
                <span className="tracking-[0.14em] uppercase text-[#FEEDCA]/90">
                  {profile.aspiringRole}
                </span>
                <span className="font-mono-tabular text-[#FF4F00]">
                  {profile.monogram}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Metrics & Scroll Row Below Split */}
        <motion.div
          {...textReveal(0.28)}
          className="mt-8 sm:mt-10 md:mt-14 border-t border-[#FEEDCA]/10 pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8"
        >
          <div className="grid grid-cols-3 gap-4 sm:gap-12">
            {stats.map((stat) => (
              <div key={stat.id} className="space-y-1">
                <div className="font-mono-tabular text-xl sm:text-3xl font-semibold tracking-tight text-[#FEEDCA]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#C7BBAA]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {nextSectionId && (
            <button
              type="button"
              onClick={() => scrollToSection(nextSectionId)}
              className="group inline-flex min-h-[40px] items-center gap-2.5 self-start sm:self-end text-xs tracking-[0.16em] uppercase text-[#C7BBAA] transition-colors duration-150 hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
            >
              <span>Scroll to explore</span>
              <ArrowDown
                className="h-4 w-4 text-[#FF2400] transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
