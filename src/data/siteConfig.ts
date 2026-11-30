import type { SiteConfig } from '../types/portfolio';

export const siteConfig: SiteConfig = {
  sections: {
    home: true,
    about: true,
    education: true,
    experience: true,
    projects: true,
    skills: true,
    certifications: true,
    achievements: true,
    leadership: true,
    contact: true,
  },
  sorting: {
    projects: 'chronological',
    experience: 'chronological',
    certifications: 'chronological',
    achievements: 'chronological',
    education: 'manual',
    leadership: 'manual',
  },
  assets: {
    heroPortraitUrl: '/assets/profile/portrait.webp',
    resumeDocumentUrl: '/assets/documents/Yatham_Anand_Resume.pdf',
    resumeDownloadFileName: 'Yatham_Anand_Resume.pdf',
  },
  features: {
    enableResumeModal: true,
    enableContactForm: true,
  },
};
