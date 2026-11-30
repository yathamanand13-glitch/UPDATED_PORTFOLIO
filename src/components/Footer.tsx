import { ArrowUp } from 'lucide-react';
import type { NavigationItem, ProfileData } from '../types/portfolio';
import { scrollToSection } from '../utils/scroll';

interface FooterProps {
  profile: ProfileData;
  navigation: NavigationItem[];
  topSectionId: string;
}

export function Footer({ profile, navigation, topSectionId }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const primaryNav = navigation.filter((item) => item.placement === 'primary');

  return (
    <footer className="border-t border-[#FEEDCA]/10 bg-[#000000] py-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#FEEDCA]/10 pb-8">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold tracking-[0.14em] uppercase text-[#FEEDCA]">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-xs text-[#C7BBAA]">
              {profile.professionalTitle} · {profile.aspiringRole}
            </p>
          </div>

          {primaryNav.length > 0 && (
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C7BBAA]"
            >
              {primaryNav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.sectionId);
                  }}
                  className="transition-colors hover:text-[#FEEDCA] whitespace-nowrap shrink-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          <button
            type="button"
            onClick={() => scrollToSection(topSectionId)}
            className="inline-flex items-center gap-2 self-start md:self-auto border border-[#FEEDCA]/20 px-4 py-2 text-xs tracking-[0.1em] uppercase text-[#FEEDCA] transition-colors duration-150 hover:border-[#FF4F00] whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#FF2400]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C7BBAA]/75">
          <p>
            © {currentYear} {profile.fullName}. All rights reserved.
          </p>
          <p>{profile.ethos.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
