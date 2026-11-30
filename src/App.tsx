import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Leadership } from './components/Leadership';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useActiveSection } from './hooks/useActiveSection';
import { usePortfolioData } from './hooks/usePortfolioData';
import type { SectionId } from './types/portfolio';

const ResumeModal = lazy(() =>
  import('./components/ui/ResumeModal').then((module) => ({
    default: module.ResumeModal,
  })),
);

const SECTION_RENDER_ORDER: Exclude<SectionId, 'home'>[] = [
  'about',
  'education',
  'experience',
  'projects',
  'skills',
  'certifications',
  'achievements',
  'leadership',
  'contact',
];

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const snapshot = usePortfolioData();
  const { siteConfig, profile, stats, navigation } = snapshot;

  const enabledBodySections = useMemo(
    () =>
      SECTION_RENDER_ORDER.filter(
        (sectionId) => siteConfig.sections[sectionId] === true,
      ),
    [siteConfig.sections],
  );

  const observedSectionIds = useMemo(() => {
    const list: string[] = [];
    if (siteConfig.sections.home) list.push('home');
    list.push(...enabledBodySections);
    return list;
  }, [siteConfig.sections.home, enabledBodySections]);

  const activeSection = useActiveSection(observedSectionIds);

  const navActiveSection = useMemo(() => {
    const primaryIds = new Set(
      navigation
        .filter((item) => item.placement === 'primary')
        .map((item) => item.sectionId),
    );

    if (primaryIds.has(activeSection as SectionId)) {
      return activeSection;
    }

    if (activeSection === 'education' && primaryIds.has('about')) {
      return 'about';
    }

    if (
      (activeSection === 'certifications' ||
        activeSection === 'achievements' ||
        activeSection === 'leadership') &&
      primaryIds.has('skills')
    ) {
      return 'skills';
    }

    return activeSection;
  }, [activeSection, navigation]);

  const exploreTargetId = siteConfig.sections.projects
    ? 'projects'
    : enabledBodySections[0];

  const firstBodySectionId = enabledBodySections[0];
  const topAnchorId = siteConfig.sections.home
    ? 'home'
    : firstBodySectionId ?? 'home';

  useEffect(() => {
    const envSiteUrl = import.meta.env.VITE_SITE_URL?.trim();
    const canonicalHref =
      envSiteUrl && /^https?:\/\//i.test(envSiteUrl)
        ? envSiteUrl.replace(/\/+$/, '') + '/'
        : `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalHref);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FEEDCA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#FF2400] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FEEDCA]"
      >
        Skip to content
      </a>

      <Navbar
        profile={profile}
        navigation={navigation}
        activeSection={navActiveSection}
      />

      <main id="main-content">
        {siteConfig.sections.home && (
          <Hero
            profile={profile}
            stats={stats}
            portraitUrl={siteConfig.assets.heroPortraitUrl}
            resumeUrl={siteConfig.assets.resumeDocumentUrl}
            resumeFileName={siteConfig.assets.resumeDownloadFileName}
            exploreTargetId={exploreTargetId}
            nextSectionId={firstBodySectionId}
            enableResumeModal={siteConfig.features.enableResumeModal}
            onOpenResume={() => setResumeOpen(true)}
          />
        )}

        {enabledBodySections.map((sectionId, position) => {
          const indexLabel = String(position + 1).padStart(2, '0');
          const surface: 'primary' | 'secondary' =
            position % 2 === 0 ? 'secondary' : 'primary';

          switch (sectionId) {
            case 'about':
              return (
                <About
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  profile={profile}
                />
              );
            case 'education':
              return (
                <Education
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  entries={snapshot.education}
                />
              );
            case 'experience':
              return (
                <Experience
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  entries={snapshot.experience}
                />
              );
            case 'projects':
              return (
                <Projects
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  projects={snapshot.projects}
                />
              );
            case 'skills':
              return (
                <Skills
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  categories={snapshot.skills}
                />
              );
            case 'certifications':
              return (
                <Certifications
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  entries={snapshot.certifications}
                />
              );
            case 'achievements':
              return (
                <Achievements
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  entries={snapshot.achievements}
                />
              );
            case 'leadership':
              return (
                <Leadership
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  entries={snapshot.leadership}
                />
              );
            case 'contact':
              return (
                <Contact
                  key={sectionId}
                  index={indexLabel}
                  surface={surface}
                  contact={profile.contact}
                  enableForm={siteConfig.features.enableContactForm}
                />
              );
            default:
              return null;
          }
        })}
      </main>

      <Footer
        profile={profile}
        navigation={navigation}
        topSectionId={topAnchorId}
      />

      {siteConfig.features.enableResumeModal && resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
            snapshot={snapshot}
          />
        </Suspense>
      )}
    </div>
  );
}
