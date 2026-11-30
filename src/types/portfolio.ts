export type SectionId =
  | 'home'
  | 'about'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'achievements'
  | 'leadership'
  | 'contact';

export type SortMode = 'chronological' | 'manual';

export interface SiteConfig {
  sections: Record<SectionId, boolean>;
  sorting: {
    projects: SortMode;
    experience: SortMode;
    certifications: SortMode;
    achievements: SortMode;
    education: SortMode;
    leadership: SortMode;
  };
  assets: {
    heroPortraitUrl: string;
    resumeDocumentUrl: string;
    resumeDownloadFileName: string;
  };
  features: {
    enableResumeModal: boolean;
    enableContactForm: boolean;
  };
}

export interface NavigationItem {
  id: string;
  sectionId: SectionId;
  label: string;
  placement: 'primary' | 'secondary' | 'footer';
  visible: boolean;
  sortOrder: number;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
}

export interface ContactDetails {
  name: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  githubUrl: string;
  githubLabel: string;
  availability: string;
}

export interface AboutContent {
  headline: string;
  paragraphs: string[];
  focusAreas: string[];
}

export interface ProfileData {
  monogram: string;
  firstName: string;
  lastName: string;
  fullName: string;
  greeting: string;
  professionalTitle: string;
  aspiringRole: string;
  tagline: string;
  interests: string[];
  ethos: string[];
  portraitAlt: string;
  about: AboutContent;
  contact: ContactDetails;
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  highlights?: string[];
  visible: boolean;
  sortOrder: number;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  employmentType: string;
  duration: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  responsibilities: string[];
  technologies?: string[];
  visible: boolean;
  sortOrder: number;
}

export interface ProjectEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  status?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  startDate?: string;
  endDate?: string;
  featured: boolean;
  visible: boolean;
  sortOrder: number;
}

export interface SkillItemEntry {
  id: string;
  name: string;
  visible: boolean;
  sortOrder: number;
}

export interface SkillCategoryEntry {
  id: string;
  title: string;
  items: SkillItemEntry[];
  visible: boolean;
  sortOrder: number;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer?: string;
  category: 'Certification' | 'Job Simulation' | 'Workshop';
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImageUrl?: string;
  visible: boolean;
  sortOrder: number;
}

export interface AchievementEntry {
  id: string;
  title: string;
  type: string;
  date?: string;
  organization?: string;
  description?: string;
  visible: boolean;
  sortOrder: number;
}

export interface LeadershipEntry {
  id: string;
  role: string;
  context: string;
  description: string;
  period?: string;
  startDate?: string;
  endDate?: string;
  visible: boolean;
  sortOrder: number;
}

export interface PortfolioSnapshot {
  siteConfig: SiteConfig;
  profile: ProfileData;
  stats: HeroStat[];
  navigation: NavigationItem[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillCategoryEntry[];
  certifications: CertificationEntry[];
  achievements: AchievementEntry[];
  leadership: LeadershipEntry[];
}
