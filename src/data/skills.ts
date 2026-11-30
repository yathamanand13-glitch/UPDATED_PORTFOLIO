import type { SkillCategoryEntry } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategoryEntry[] = [
  {
    id: 'skills-programming-languages',
    title: 'Programming Languages',
    visible: true,
    sortOrder: 1,
    items: [
      { id: 'skill-java', name: 'Java', visible: true, sortOrder: 1 },
      { id: 'skill-c', name: 'C', visible: true, sortOrder: 2 },
      { id: 'skill-sql', name: 'SQL', visible: true, sortOrder: 3 },
      { id: 'skill-javascript', name: 'JavaScript', visible: true, sortOrder: 4 },
    ],
  },
  {
    id: 'skills-web-development',
    title: 'Web Development',
    visible: true,
    sortOrder: 2,
    items: [
      { id: 'skill-html', name: 'HTML', visible: true, sortOrder: 1 },
      { id: 'skill-css', name: 'CSS', visible: true, sortOrder: 2 },
    ],
  },
  {
    id: 'skills-cloud-platforms',
    title: 'Cloud and Platforms',
    visible: true,
    sortOrder: 3,
    items: [
      { id: 'skill-aws', name: 'AWS', visible: true, sortOrder: 1 },
      { id: 'skill-salesforce', name: 'Salesforce', visible: true, sortOrder: 2 },
      { id: 'skill-firebase', name: 'Firebase', visible: true, sortOrder: 3 },
      { id: 'skill-supabase', name: 'Supabase', visible: true, sortOrder: 4 },
      {
        id: 'skill-cloudflare-workers',
        name: 'Cloudflare Workers',
        visible: true,
        sortOrder: 5,
      },
    ],
  },
  {
    id: 'skills-tools',
    title: 'Tools',
    visible: true,
    sortOrder: 4,
    items: [
      { id: 'skill-git', name: 'Git', visible: true, sortOrder: 1 },
      { id: 'skill-github', name: 'GitHub', visible: true, sortOrder: 2 },
      { id: 'skill-vscode', name: 'VS Code', visible: true, sortOrder: 3 },
      {
        id: 'skill-android-studio',
        name: 'Android Studio',
        visible: true,
        sortOrder: 4,
      },
      { id: 'skill-render', name: 'Render', visible: true, sortOrder: 5 },
    ],
  },
  {
    id: 'skills-core-concepts',
    title: 'Core Concepts',
    visible: true,
    sortOrder: 5,
    items: [
      {
        id: 'skill-oop',
        name: 'Object-Oriented Programming',
        visible: true,
        sortOrder: 1,
      },
      { id: 'skill-dbms', name: 'DBMS', visible: true, sortOrder: 2 },
      { id: 'skill-sdlc', name: 'SDLC', visible: true, sortOrder: 3 },
      {
        id: 'skill-cloud-fundamentals',
        name: 'Cloud Computing Fundamentals',
        visible: true,
        sortOrder: 4,
      },
      { id: 'skill-apis', name: 'APIs', visible: true, sortOrder: 5 },
      { id: 'skill-networking', name: 'Networking', visible: true, sortOrder: 6 },
    ],
  },
  {
    id: 'skills-ai-tools',
    title: 'AI Tools',
    visible: true,
    sortOrder: 6,
    items: [
      { id: 'skill-chatgpt', name: 'ChatGPT', visible: true, sortOrder: 1 },
      {
        id: 'skill-github-copilot',
        name: 'GitHub Copilot',
        visible: true,
        sortOrder: 2,
      },
    ],
  },
];
