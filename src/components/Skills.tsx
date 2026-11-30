import { useEffect, useState, type ComponentType } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Wrench,
} from 'lucide-react';
import type { SkillCategoryEntry } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionContainer } from './ui/SectionContainer';

interface SkillsProps {
  index: string;
  surface: 'primary' | 'secondary';
  categories: SkillCategoryEntry[];
}

function getCategoryIcon(
  categoryId: string,
  title: string,
): ComponentType<{ className?: string; 'aria-hidden'?: boolean }> {
  const key = `${categoryId} ${title}`.toLowerCase();
  if (key.includes('language')) return Code2;
  if (key.includes('web')) return Globe;
  if (key.includes('cloud') || key.includes('platform')) return Cloud;
  if (key.includes('tool') && !key.includes('ai')) return Wrench;
  if (key.includes('concept')) return Cpu;
  if (key.includes('ai')) return Bot;
  return Layers;
}

export function Skills({ index, surface, categories }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    if (
      activeCategory !== 'all' &&
      !categories.some((cat) => cat.id === activeCategory)
    ) {
      setActiveCategory('all');
    }
  }, [categories, activeCategory]);

  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((group) => group.id === activeCategory);

  const tabInactiveBg = surface === 'secondary' ? 'bg-[#000000]' : 'bg-[#101010]';

  return (
    <SectionContainer
      id="skills"
      index={index}
      title="Technical Skills"
      subtitle="Languages, platforms, engineering foundations, and tooling."
      surface={surface}
    >
      {categories.length === 0 ? (
        <p className="border-y border-[#FEEDCA]/10 py-8 text-sm text-[#C7BBAA]">
          No visible technical skill categories configured.
        </p>
      ) : (
        <>
          {categories.length > 1 && (
            <Reveal>
              <div
                role="tablist"
                aria-label="Filter skill categories"
                className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#FEEDCA]/10 pb-5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    activeCategory === 'all'
                      ? 'bg-[#FF2400] text-[#FEEDCA]'
                      : `${tabInactiveBg} border border-[#FEEDCA]/15 text-[#C7BBAA] hover:border-[#FF4F00]/60 hover:text-[#FEEDCA]`
                  }`}
                >
                  All Categories
                </button>
                {categories.map((group) => {
                  const isSelected = activeCategory === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveCategory(group.id)}
                      className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#FF2400] text-[#FEEDCA]'
                          : `${tabInactiveBg} border border-[#FEEDCA]/15 text-[#C7BBAA] hover:border-[#FF4F00]/60 hover:text-[#FEEDCA]`
                      }`}
                    >
                      {group.title}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCategories.map((group, idx) => {
              const IconComponent = getCategoryIcon(group.id, group.title);
              return (
                <Reveal key={group.id} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between bg-[#171311] border border-[#FEEDCA]/10 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4F00]/45">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#FEEDCA]/10 pb-4">
                        <div className="flex items-center gap-2.5">
                          <IconComponent
                            className="h-4 w-4 text-[#FF2400]"
                            aria-hidden={true}
                          />
                          <span className="font-mono-tabular text-xs text-[#FF2400]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-xs text-[#C7BBAA]/75">
                          {group.items.length}{' '}
                          {group.items.length === 1 ? 'Skill' : 'Skills'}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-[#FEEDCA]">
                        {group.title}
                      </h3>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-[#FEEDCA]/10 pt-5 text-sm text-[#C7BBAA]">
                      {group.items.map((skill) => (
                        <li
                          key={skill.id}
                          className="group/item flex items-center justify-between border-b border-[#FEEDCA]/[0.06] pb-2 last:border-b-0 last:pb-0 transition-colors duration-150 hover:text-[#FEEDCA]"
                        >
                          <span>{skill.name}</span>
                          <span
                            aria-hidden="true"
                            className="font-mono-tabular text-xs text-[#FF4F00] opacity-0 transition-opacity duration-150 group-hover/item:opacity-100"
                          >
                            —
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </>
      )}
    </SectionContainer>
  );
}
