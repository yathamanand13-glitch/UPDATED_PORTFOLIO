import type {
  AchievementEntry,
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  LeadershipEntry,
  NavigationItem,
  ProjectEntry,
  SkillCategoryEntry,
} from '../types/portfolio';

export function sanitizeText(
  value: string | undefined | null,
  fallback = '',
): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function sanitizeStringArray(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  return values
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function sanitizeHttpUrl(url?: string): string | undefined {
  if (typeof url !== 'string') return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeAssetPath(path?: string): string | undefined {
  if (typeof path !== 'string') return undefined;
  const trimmed = path.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/')) return trimmed;
  return sanitizeHttpUrl(trimmed);
}

export function parseSafeDate(dateInput?: string): number | null {
  if (typeof dateInput !== 'string') return null;
  const trimmed = dateInput.trim();
  if (!trimmed) return null;

  // Handle YYYY cleanly as UTC start of year
  if (/^\d{4}$/.test(trimmed)) {
    const ms = Date.parse(`${trimmed}-01-01T00:00:00Z`);
    return Number.isNaN(ms) ? null : ms;
  }

  // Handle YYYY-MM cleanly
  if (/^\d{4}-\d{2}$/.test(trimmed)) {
    const ms = Date.parse(`${trimmed}-01T00:00:00Z`);
    return Number.isNaN(ms) ? null : ms;
  }

  const ms = Date.parse(trimmed);
  return Number.isNaN(ms) ? null : ms;
}

export function normalizeProject(raw: ProjectEntry): ProjectEntry | null {
  if (!raw || raw.visible === false) return null;

  return {
    id: sanitizeText(raw.id, `project-${raw.sortOrder ?? 0}`),
    title: sanitizeText(raw.title, 'Untitled Project'),
    category: sanitizeText(raw.category, 'Software Project'),
    description: sanitizeText(
      raw.description,
      'Project overview details are currently being updated.',
    ),
    features: sanitizeStringArray(raw.features),
    technologies: sanitizeStringArray(raw.technologies),
    status: sanitizeText(raw.status) || undefined,
    githubUrl: sanitizeHttpUrl(raw.githubUrl),
    liveUrl: sanitizeHttpUrl(raw.liveUrl),
    image: sanitizeAssetPath(raw.image),
    startDate: sanitizeText(raw.startDate) || undefined,
    endDate: sanitizeText(raw.endDate) || undefined,
    featured: Boolean(raw.featured),
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeExperience(
  raw: ExperienceEntry,
): ExperienceEntry | null {
  if (!raw || raw.visible === false) return null;

  return {
    id: sanitizeText(raw.id, `experience-${raw.sortOrder ?? 0}`),
    organization: sanitizeText(raw.organization, 'Organization'),
    role: sanitizeText(raw.role, 'Role'),
    employmentType: sanitizeText(raw.employmentType, 'Experience'),
    duration: sanitizeText(raw.duration, 'Duration not specified'),
    location: sanitizeText(raw.location) || undefined,
    startDate: sanitizeText(raw.startDate) || undefined,
    endDate: sanitizeText(raw.endDate) || undefined,
    current: Boolean(raw.current),
    responsibilities: sanitizeStringArray(raw.responsibilities),
    technologies: sanitizeStringArray(raw.technologies),
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeEducation(
  raw: EducationEntry,
): EducationEntry | null {
  if (!raw || raw.visible === false) return null;

  return {
    id: sanitizeText(raw.id, `education-${raw.sortOrder ?? 0}`),
    institution: sanitizeText(raw.institution, 'Institution'),
    qualification: sanitizeText(raw.qualification, 'Qualification'),
    period: sanitizeText(raw.period, ''),
    scoreLabel: sanitizeText(raw.scoreLabel, 'Score'),
    scoreValue: sanitizeText(raw.scoreValue, '—'),
    startDate: sanitizeText(raw.startDate) || undefined,
    endDate: sanitizeText(raw.endDate) || undefined,
    location: sanitizeText(raw.location) || undefined,
    highlights: sanitizeStringArray(raw.highlights),
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeSkillCategory(
  raw: SkillCategoryEntry,
): SkillCategoryEntry | null {
  if (!raw || raw.visible === false) return null;

  const visibleItems = Array.isArray(raw.items)
    ? raw.items
        .filter((item) => item && item.visible !== false && sanitizeText(item.name).length > 0)
        .map((item) => ({
          id: sanitizeText(item.id, item.name.toLowerCase()),
          name: sanitizeText(item.name),
          visible: item.visible !== false,
          sortOrder: typeof item.sortOrder === 'number' ? item.sortOrder : 999,
        }))
        .sort((a, b) => a.sortOrder - b.sortOrder)
    : [];

  if (visibleItems.length === 0) return null;

  return {
    id: sanitizeText(raw.id, `skill-cat-${raw.sortOrder ?? 0}`),
    title: sanitizeText(raw.title, 'Technical Skills'),
    items: visibleItems,
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeCertification(
  raw: CertificationEntry,
): CertificationEntry | null {
  if (!raw || raw.visible === false) return null;

  const validCategories = new Set([
    'Certification',
    'Job Simulation',
    'Workshop',
  ]);
  const category = validCategories.has(raw.category)
    ? raw.category
    : 'Certification';

  return {
    id: sanitizeText(raw.id, `cert-${raw.sortOrder ?? 0}`),
    title: sanitizeText(raw.title, 'Untitled Credential'),
    issuer: sanitizeText(raw.issuer) || undefined,
    category,
    issueDate: sanitizeText(raw.issueDate) || undefined,
    credentialId: sanitizeText(raw.credentialId) || undefined,
    verificationUrl: sanitizeHttpUrl(raw.verificationUrl),
    certificateImageUrl: sanitizeAssetPath(raw.certificateImageUrl),
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeAchievement(
  raw: AchievementEntry,
): AchievementEntry | null {
  if (!raw || raw.visible === false) return null;

  return {
    id: sanitizeText(raw.id, `achievement-${raw.sortOrder ?? 0}`),
    title: sanitizeText(raw.title, 'Achievement'),
    type: sanitizeText(raw.type, 'Participation'),
    date: sanitizeText(raw.date) || undefined,
    organization: sanitizeText(raw.organization) || undefined,
    description: sanitizeText(raw.description) || undefined,
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeLeadership(
  raw: LeadershipEntry,
): LeadershipEntry | null {
  if (!raw || raw.visible === false) return null;

  return {
    id: sanitizeText(raw.id, `leadership-${raw.sortOrder ?? 0}`),
    role: sanitizeText(raw.role, 'Role'),
    context: sanitizeText(raw.context, 'Community'),
    description: sanitizeText(raw.description, ''),
    period: sanitizeText(raw.period) || undefined,
    startDate: sanitizeText(raw.startDate) || undefined,
    endDate: sanitizeText(raw.endDate) || undefined,
    visible: true,
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}

export function normalizeNavigationItem(
  raw: NavigationItem,
): NavigationItem | null {
  if (!raw || raw.visible === false) return null;
  return {
    ...raw,
    label: sanitizeText(raw.label, raw.sectionId),
    sortOrder: typeof raw.sortOrder === 'number' ? raw.sortOrder : 999,
  };
}
