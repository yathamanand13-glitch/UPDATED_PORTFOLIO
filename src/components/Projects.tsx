import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface ProjectsProps {
  index: string;
  surface: 'primary' | 'secondary';
  projects: ProjectEntry[];
}

export function Projects({ index, surface, projects }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((project) => project.category).filter(Boolean)),
    );
    return ['All', ...unique];
  }, [projects]);

  useEffect(() => {
    if (selectedCategory !== 'All' && !categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  const filteredProjects = useMemo(() => {
    const list =
      selectedCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === selectedCategory);
    // Keep featured projects prominent when viewing All without disturbing date/sort order among peers
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [projects, selectedCategory]);

  useEffect(() => {
    if (!activeProject) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeProject]);

  const tabInactiveBg = surface === 'secondary' ? 'bg-[#000000]' : 'bg-[#101010]';

  return (
    <SectionContainer
      id="projects"
      index={index}
      title="Projects"
      subtitle="Software engineering, web, mobile, and system design work."
      surface={surface}
    >
      {projects.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible projects configured.
        </p>
      ) : (
        <>
          {categories.length > 2 && (
            <Reveal>
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#FEEDCA]/10 pb-5"
              >
                {categories.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={isSelected}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#FF2400] text-[#FEEDCA]'
                          : `${tabInactiveBg} border border-[#FEEDCA]/15 text-[#C7BBAA] hover:border-[#FF4F00]/60 hover:text-[#FEEDCA]`
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => {
              const displayIdx = String(idx + 1).padStart(2, '0');
              const hasImage =
                Boolean(project.image) && !failedImages[project.id];

              return (
                <Reveal key={project.id} delay={idx * 0.05}>
                  <article className="group flex h-full flex-col justify-between bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4F00]/55">
                    <div>
                      {/* Visual Plate: Real screenshot if available, or clean editorial typographic plate */}
                      {hasImage ? (
                        <div className="mb-6 aspect-[16/9] w-full overflow-hidden border border-[#FEEDCA]/10 bg-[#101010]">
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="relative mb-6 flex h-32 w-full flex-col justify-between overflow-hidden border border-[#FEEDCA]/10 bg-[#101010] p-4 transition-colors duration-200 group-hover:border-[#FF4F00]/35"
                        >
                          <div
                            className="pointer-events-none absolute inset-0 opacity-[0.06]"
                            style={{
                              backgroundImage:
                                'linear-gradient(to right, #FEEDCA 1px, transparent 1px), linear-gradient(to bottom, #FEEDCA 1px, transparent 1px)',
                              backgroundSize: '32px 32px',
                            }}
                          />
                          <div className="relative flex items-center justify-between text-xs font-mono-tabular">
                            <span className="text-[#FF2400]">{displayIdx}</span>
                            <span className="text-[#C7BBAA]/75">
                              {project.featured ? 'Featured' : 'Project'}
                            </span>
                          </div>
                          <div className="relative flex items-end justify-between gap-4">
                            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#FEEDCA]/90 truncate">
                              {project.title}
                            </span>
                            <span className="h-2 w-2 shrink-0 border-r border-b border-[#FF4F00]" />
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7BBAA]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono-tabular text-[#FF2400] shrink-0">
                            {displayIdx}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.category}</span>
                        </div>
                        {project.status && (
                          <span className="font-mono-tabular text-[#FF4F00] shrink-0">
                            {project.status}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#FEEDCA] transition-colors duration-150 group-hover:text-[#FF4F00]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#C7BBAA]">
                        {project.description}
                      </p>

                      {project.features.length > 0 && (
                        <ul className="mt-5 space-y-2 border-t border-[#FEEDCA]/10 pt-4 text-xs sm:text-sm text-[#C7BBAA]">
                          {project.features.slice(0, 3).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-baseline gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono-tabular text-xs text-[#E34234] shrink-0"
                              >
                                —
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                          {project.features.length > 3 && (
                            <li className="text-xs text-[#C7BBAA]/75 pl-5">
                              +{project.features.length - 3} more in details
                            </li>
                          )}
                        </ul>
                      )}
                    </div>

                    <div className="mt-7 border-t border-[#FEEDCA]/10 pt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="font-mono-tabular text-xs text-[#C7BBAA]/85">
                        {project.technologies.join(' · ')}
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#C7BBAA] transition-colors duration-150 hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
                          >
                            <span>GitHub</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#C7BBAA] transition-colors duration-150 hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
                          >
                            <span>Live</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold tracking-[0.08em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:text-[#FF4F00] whitespace-nowrap shrink-0"
                        >
                          <span>View Details</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </>
      )}

      {/* Animated Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl max-h-[88vh] overflow-y-auto border border-[#FEEDCA]/20 bg-[#171311] p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#FEEDCA]/10 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C7BBAA]">
                    <span>{activeProject.category}</span>
                    {activeProject.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#FF4F00]">
                          {activeProject.status}
                        </span>
                      </>
                    )}
                    {(activeProject.endDate || activeProject.startDate) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">
                          {activeProject.endDate || activeProject.startDate}
                        </span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-semibold text-[#FEEDCA]"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FEEDCA]/15 text-[#C7BBAA] transition-colors duration-150 hover:border-[#FF4F00] hover:text-[#FEEDCA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm text-[#C7BBAA]">
                <p className="leading-relaxed text-[#FEEDCA]/90">
                  {activeProject.description}
                </p>

                {activeProject.features.length > 0 && (
                  <div className="border-t border-[#FEEDCA]/10 pt-4">
                    <p className="text-xs tracking-[0.12em] uppercase text-[#FEEDCA] mb-3">
                      Key Features & Architecture
                    </p>
                    <ul className="space-y-2">
                      {activeProject.features.map((feature) => (
                        <li key={feature} className="flex items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className="font-mono-tabular text-xs text-[#FF4F00]"
                          >
                            —
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-[#FEEDCA]/10 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono-tabular text-xs text-[#C7BBAA]">
                    {activeProject.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 bg-[#FF2400] px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:bg-[#FF4F00] whitespace-nowrap shrink-0"
                      >
                        <span>View Repository</span>
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 border border-[#FEEDCA]/25 px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:border-[#FF4F00] whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
}
