import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 120) {
        setActiveId(sectionIds[0] ?? 'home');
        return;
      }

      const viewportCenter = scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0] ?? 'home';

      for (const el of elements) {
        if (el.offsetTop <= viewportCenter) {
          current = el.id;
        }
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeId;
}
