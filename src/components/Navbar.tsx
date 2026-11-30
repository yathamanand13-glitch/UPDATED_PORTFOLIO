import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { NavigationItem, ProfileData } from '../types/portfolio';
import { scrollToSection } from '../utils/scroll';

interface NavbarProps {
  profile: ProfileData;
  navigation: NavigationItem[];
  activeSection: string;
}

export function Navbar({ profile, navigation, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const primaryItems = navigation.filter((item) => item.placement === 'primary');
  const secondaryItems = navigation.filter(
    (item) => item.placement === 'secondary',
  );

  const contactItem = primaryItems.find((item) => item.sectionId === 'contact');
  const centerLinks = primaryItems.filter(
    (item) => item.sectionId !== 'contact',
  );

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#FEEDCA]/10 bg-[#000000]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 md:px-10">
        {/* Zone 1: Minimal YA monogram & YATHAM ANAND wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(primaryItems[0]?.sectionId ?? 'home');
          }}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group"
          aria-label={`${profile.fullName} Home`}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="0.75"
              y="0.75"
              width="26.5"
              height="26.5"
              stroke="#FEEDCA"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              className="transition-colors duration-200 group-hover:stroke-[#FF4F00]"
            />
            <path
              d="M6.5 8L11.2 15.2V20.5M15.8 8L11.2 15.2"
              stroke="#FEEDCA"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
            <path
              d="M15.2 20.5L18.5 8L21.8 20.5M16.4 16.5H20.6"
              stroke="#FF2400"
              strokeWidth="1.5"
              strokeLinecap="square"
            />
          </svg>
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#FEEDCA] uppercase">
            {profile.firstName} {profile.lastName}
          </span>
        </a>

        {/* Zone 2: Dynamic Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {centerLinks.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.id}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 group ${
                  isActive
                    ? 'text-[#FEEDCA]'
                    : 'text-[#C7BBAA] hover:text-[#FEEDCA]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF2400] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {contactItem && (
            <a
              href={`#${contactItem.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(contactItem.sectionId);
              }}
              aria-current={
                activeSection === contactItem.sectionId ? 'page' : undefined
              }
              className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeSection === contactItem.sectionId
                  ? 'bg-[#FF4F00] text-[#FEEDCA]'
                  : 'bg-[#FF2400] text-[#FEEDCA] hover:bg-[#FF4F00]'
              }`}
            >
              {contactItem.label}
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#FEEDCA]/20 text-[#FEEDCA] transition-colors duration-150 hover:border-[#FF4F00]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#FEEDCA]/10 bg-[#101010] px-4 sm:px-6 py-5 max-h-[80vh] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {primaryItems.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.id}
                    href={`#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.sectionId);
                    }}
                    className={`flex min-h-[44px] items-center justify-between border-b border-[#FEEDCA]/10 py-3 text-sm font-medium tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? 'text-[#FF2400]'
                        : 'text-[#C7BBAA] hover:text-[#FEEDCA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tabular text-xs text-[#C7BBAA]/60">
                      #
                    </span>
                  </a>
                );
              })}
            </nav>

            {secondaryItems.length > 0 && (
              <div className="mt-5 pt-1">
                <p className="mb-2.5 text-xs tracking-[0.12em] uppercase text-[#C7BBAA]/70">
                  Additional Sections
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#C7BBAA]">
                  {secondaryItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.sectionId)}
                      className="min-h-[40px] py-2 text-left hover:text-[#FEEDCA] transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
