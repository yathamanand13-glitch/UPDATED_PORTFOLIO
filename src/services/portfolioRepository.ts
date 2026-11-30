import { ACHIEVEMENT_ENTRIES } from '../data/achievements';
import { CERTIFICATION_ENTRIES } from '../data/certifications';
import { EDUCATION_ENTRIES } from '../data/education';
import { EXPERIENCE_ENTRIES } from '../data/experience';
import { LEADERSHIP_ENTRIES } from '../data/leadership';
import { NAVIGATION_ITEMS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import { PROJECT_ENTRIES } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { SKILL_CATEGORIES } from '../data/skills';
import type {
  AchievementEntry,
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  HeroStat,
  LeadershipEntry,
  NavigationItem,
  PortfolioSnapshot,
  ProfileData,
  ProjectEntry,
  SiteConfig,
  SkillCategoryEntry,
} from '../types/portfolio';
import { sortChronological, sortManual } from '../utils/sorting';
import {
  normalizeAchievement,
  normalizeCertification,
  normalizeEducation,
  normalizeExperience,
  normalizeLeadership,
  normalizeNavigationItem,
  normalizeProject,
  normalizeSkillCategory,
} from '../utils/validation';

export interface PortfolioRepository {
  getSiteConfig(): SiteConfig;
  getProfile(): ProfileData;
  getNavigation(): NavigationItem[];
  getEducation(): EducationEntry[];
  getExperience(): ExperienceEntry[];
  getProjects(): ProjectEntry[];
  getSkills(): SkillCategoryEntry[];
  getCertifications(): CertificationEntry[];
  getAchievements(): AchievementEntry[];
  getLeadership(): LeadershipEntry[];
  getHeroStats(): HeroStat[];
  getSnapshot(): PortfolioSnapshot;
}

export interface LocalPortfolioSource {
  siteConfig: SiteConfig;
  profile: ProfileData;
  navigation: NavigationItem[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillCategoryEntry[];
  certifications: CertificationEntry[];
  achievements: AchievementEntry[];
  leadership: LeadershipEntry[];
}

export function createLocalPortfolioRepository(
  source: LocalPortfolioSource,
): PortfolioRepository {
  const getSiteConfig = (): SiteConfig => source.siteConfig;
  const getProfile = (): ProfileData => source.profile;

  const getEducation = (): EducationEntry[] => {
    const valid = source.education
      .map(normalizeEducation)
      .filter((item): item is EducationEntry => item !== null);
    return sortManual(valid);
  };

  const getExperience = (): ExperienceEntry[] => {
    const valid = source.experience
      .map(normalizeExperience)
      .filter((item): item is ExperienceEntry => item !== null);
    return sortChronological(valid, {
      getPrimaryDate: (item) => item.endDate,
      getFallbackDate: (item) => item.startDate,
      isCurrent: (item) => Boolean(item.current),
      mode: source.siteConfig.sorting.experience,
    });
  };

  const getProjects = (): ProjectEntry[] => {
    const valid = source.projects
      .map(normalizeProject)
      .filter((item): item is ProjectEntry => item !== null);
    return sortChronological(valid, {
      getPrimaryDate: (item) => item.endDate,
      getFallbackDate: (item) => item.startDate,
      mode: source.siteConfig.sorting.projects,
    });
  };

  const getSkills = (): SkillCategoryEntry[] => {
    const valid = source.skills
      .map(normalizeSkillCategory)
      .filter((item): item is SkillCategoryEntry => item !== null);
    return sortManual(valid);
  };

  const getCertifications = (): CertificationEntry[] => {
    const valid = source.certifications
      .map(normalizeCertification)
      .filter((item): item is CertificationEntry => item !== null);
    return sortChronological(valid, {
      getPrimaryDate: (item) => item.issueDate,
      mode: source.siteConfig.sorting.certifications,
    });
  };

  const getAchievements = (): AchievementEntry[] => {
    const valid = source.achievements
      .map(normalizeAchievement)
      .filter((item): item is AchievementEntry => item !== null);
    return sortChronological(valid, {
      getPrimaryDate: (item) => item.date,
      mode: source.siteConfig.sorting.achievements,
    });
  };

  const getLeadership = (): LeadershipEntry[] => {
    const valid = source.leadership
      .map(normalizeLeadership)
      .filter((item): item is LeadershipEntry => item !== null);
    return sortChronological(valid, {
      getPrimaryDate: (item) => item.endDate,
      getFallbackDate: (item) => item.startDate,
      mode: source.siteConfig.sorting.leadership,
    });
  };

  const getNavigation = (): NavigationItem[] => {
    const valid = source.navigation
      .map(normalizeNavigationItem)
      .filter((item): item is NavigationItem => item !== null)
      .filter((item) => source.siteConfig.sections[item.sectionId] === true);
    return sortManual(valid);
  };

  const getHeroStats = (): HeroStat[] => {
    const projects = getProjects();
    const experience = getExperience();
    const education = getEducation();

    // Derive CGPA from primary B.Tech entry cleanly without duplicating data
    const primaryEducation = education[0];
    const cgpaRaw = primaryEducation?.scoreValue
      ? primaryEducation.scoreValue.split('/')[0].trim()
      : '8.15';

    return [
      {
        id: 'projects',
        value: String(projects.length),
        label: projects.length === 1 ? 'Project' : 'Projects',
      },
      {
        id: 'internship',
        value: String(experience.length),
        label: experience.length === 1 ? 'Internship' : 'Internships',
      },
      {
        id: 'cgpa',
        value: cgpaRaw,
        label: primaryEducation?.scoreLabel || 'CGPA',
      },
    ];
  };

  const getSnapshot = (): PortfolioSnapshot => ({
    siteConfig: getSiteConfig(),
    profile: getProfile(),
    stats: getHeroStats(),
    navigation: getNavigation(),
    education: getEducation(),
    experience: getExperience(),
    projects: getProjects(),
    skills: getSkills(),
    certifications: getCertifications(),
    achievements: getAchievements(),
    leadership: getLeadership(),
  });

  return {
    getSiteConfig,
    getProfile,
    getNavigation,
    getEducation,
    getExperience,
    getProjects,
    getSkills,
    getCertifications,
    getAchievements,
    getLeadership,
    getHeroStats,
    getSnapshot,
  };
}

export const portfolioRepository: PortfolioRepository =
  createLocalPortfolioRepository({
    siteConfig,
    profile: PROFILE_DATA,
    navigation: NAVIGATION_ITEMS,
    education: EDUCATION_ENTRIES,
    experience: EXPERIENCE_ENTRIES,
    projects: PROJECT_ENTRIES,
    skills: SKILL_CATEGORIES,
    certifications: CERTIFICATION_ENTRIES,
    achievements: ACHIEVEMENT_ENTRIES,
    leadership: LEADERSHIP_ENTRIES,
  });
