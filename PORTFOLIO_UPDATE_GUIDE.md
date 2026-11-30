# Portfolio Content Update Guide

Welcome to your long-term portfolio maintenance guide. Every piece of information on this website lives inside the `src/data/` folder and `public/assets/`, completely separate from the visual design.

You never need to edit HTML or layout components to update your career history, projects, skills, or media.

---

## Quick File Map

| What you want to change | File to edit |
| :--- | :--- |
| Show or hide entire sections / change sorting / update portrait & resume paths | `src/data/siteConfig.ts` |
| Name, title, tagline, About Me text, and Contact links | `src/data/profile.ts` |
| Navigation bar links | `src/data/navigation.ts` |
| Education timeline | `src/data/education.ts` |
| Internships and work experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Certifications & job simulations | `src/data/certifications.ts` |
| Achievements | `src/data/achievements.ts` |
| Leadership & community roles | `src/data/leadership.ts` |
| Portrait image, project screenshots, certificate images, resume PDF | `public/assets/` |

---

## 1. How to Add a New Project

Open `src/data/projects.ts` and add a new object inside `PROJECT_ENTRIES`:

```ts
{
  id: 'proj-cloud-monitor', // Must be unique (never reuse an existing id)
  title: 'Cloud Health Monitor',
  category: 'Cloud Infrastructure', // A filter tab is created automatically
  description:
    'Built a lightweight service monitor tracking API uptime and response latency.',
  features: [
    'Automated endpoint checks.',
    'Structured alert notifications.',
  ],
  technologies: ['TypeScript', 'AWS', 'Cloudflare Workers'],
  status: 'Completed Project',
  githubUrl: 'https://github.com/yathamanand13-glitch/cloud-health-monitor',
  liveUrl: '', // Leave empty '' if no live demo exists
  image: '/assets/projects/cloud-monitor.jpg', // Optional screenshot in public/assets/projects/
  startDate: '2026-07',
  endDate: '2026-09', // Newest projects appear first automatically!
  featured: true,
  visible: true,
  sortOrder: 1,
}
```

**Note:** Because `siteConfig.sorting.projects` is set to `'chronological'`, adding an `endDate` (like `'2026-09'`) automatically places your newest project at the top, and updates the Hero project counter automatically.

---

## 2. How to Remove or Temporarily Hide an Old Project

Open `src/data/projects.ts` and find the project by its `id`:

- **To temporarily hide it (recommended):** Change `visible: true` to `visible: false`. It immediately disappears from the website and Hero count, while staying saved in your file.
- **To permanently delete it:** Delete the entire `{ ... },` block for that project.

---

## 3. How to Edit an Internship or Add Full-Time Work

Open `src/data/experience.ts`.

- **To edit an existing entry:** Update `role`, `duration`, `responsibilities`, or `employmentType`.
- **To add a new internship or full-time role:** Add a new entry inside `EXPERIENCE_ENTRIES`:

```ts
{
  id: 'exp-software-engineer-2027',
  organization: 'Company Name',
  role: 'Software Engineer',
  employmentType: 'Full-Time', // or 'Internship'
  duration: 'July 2027 – Present',
  location: 'Hyderabad, India',
  startDate: '2027-07-01',
  endDate: '',
  current: true, // 'current: true' always pins your active role to the top
  responsibilities: [
    'Developed and maintained backend microservices.',
  ],
  technologies: ['Java', 'AWS', 'SQL'],
  visible: true,
  sortOrder: 1,
}
```

---

## 4. How to Add a New Certification

Open `src/data/certifications.ts` and add a new entry inside `CERTIFICATION_ENTRIES`:

```ts
{
  id: 'cert-aws-saa-2026',
  title: 'AWS Certified Solutions Architect – Associate',
  issuer: 'Amazon Web Services',
  category: 'Certification', // 'Certification' | 'Job Simulation' | 'Workshop'
  issueDate: '2026-08', // Optional — newest dated items sort first
  credentialId: 'ABC-12345', // Optional
  verificationUrl: 'https://aws.amazon.com/verification/...', // Optional
  certificateImageUrl: '/assets/certificates/aws-saa.jpg', // Optional
  visible: true,
  sortOrder: 8,
}
```

If you upload a certificate image, place it in `public/assets/certificates/` and reference it as `'/assets/certificates/filename.jpg'`.

---

## 5. How to Update Skills

Open `src/data/skills.ts`.

- **Add a skill to an existing category:** Find the category (for example `Programming Languages`) and add a new item to its `items` array:

```ts
{ id: 'skill-python', name: 'Python', visible: true, sortOrder: 5 },
```

- **Hide a skill:** Change `visible: false` on that item.
- **Hide an entire skill category:** Change `visible: false` on the category object.
- **Add a new category:** Add a new `SkillCategoryEntry` object to `SKILL_CATEGORIES`.

---

## 6. How to Add an Achievement

Open `src/data/achievements.ts` and add a new entry inside `ACHIEVEMENT_ENTRIES`:

```ts
{
  id: 'ach-hackathon-2026',
  title: 'National Cloud Hackathon Finalist',
  type: 'Hackathon',
  date: '2026-10', // Optional — dated achievements sort newest-first
  organization: 'Organizer Name', // Optional
  description: 'Selected among top teams for cloud architecture design.', // Optional
  visible: true,
  sortOrder: 4,
}
```

---

## 7. How to Hide an Entire Section

Open `src/data/siteConfig.ts` and change any section flag inside `sections` from `true` to `false`:

```ts
export const siteConfig: SiteConfig = {
  sections: {
    home: true,
    about: true,
    education: true,
    experience: true,
    projects: true,
    skills: true,
    certifications: false, // Hides Certifications everywhere
    achievements: true,
    leadership: true,
    contact: true,
  },
  // ...
};
```

When a section is `false`, it automatically disappears from:
- The main page
- The top navigation bar and mobile menu
- The footer links
- The section numbering (the remaining sections automatically re-number `01`, `02`, `03`... with alternating backgrounds and no empty spaces).

---

## 8. How to Change the Homepage Portrait

Your portrait is rendered **only** in the Homepage Hero and controlled from a single place:

1. Place your new portrait image inside `public/assets/profile/` (for example, `public/assets/profile/portrait-2027.webp`).
2. Either overwrite `public/assets/profile/portrait.webp` directly, **or** update `heroPortraitUrl` in `src/data/siteConfig.ts`:

```ts
assets: {
  heroPortraitUrl: '/assets/profile/portrait-2027.webp',
  // ...
}
```

---

## 9. How to Replace or Attach Your Resume PDF

1. Save your PDF resume inside `public/assets/documents/` (for example, `public/assets/documents/Yatham_Anand_Resume.pdf`).
2. Make sure `resumeDocumentUrl` in `src/data/siteConfig.ts` matches that exact filename:

```ts
assets: {
  heroPortraitUrl: '/assets/profile/portrait.webp',
  resumeDocumentUrl: '/assets/documents/Yatham_Anand_Resume.pdf',
  resumeDownloadFileName: 'Yatham_Anand_Resume.pdf',
}
```

When the PDF file is present at that path, clicking **Download Resume** automatically serves your real PDF. If no PDF file is uploaded yet, it safely generates a clean text summary from your live portfolio data instead.

---

## 10. How to Change the Order of Entries

- **Automatic Chronological Order (default for Projects, Experience, Certifications, Achievements):** Add or update `endDate` / `startDate` / `issueDate` / `date` using `YYYY-MM-DD` or `YYYY-MM` format (e.g., `'2026-08'`). Newest entries appear first automatically.
- **Manual Order Override:**
  1. For items without dates, change `sortOrder` (`1` appears before `2`, `2` before `3`, etc.).
  2. To switch an entire section from date-based sorting to strict `sortOrder` sorting, open `src/data/siteConfig.ts` and change `'chronological'` to `'manual'` under `sorting`.

---

## 11. How to Update Your Professional Summary (e.g., After Graduation)

Open `src/data/profile.ts` and update:

- `professionalTitle` (e.g., `'Software Engineer'` instead of `'Computer Science Engineering Student'`)
- `aspiringRole` (e.g., `'Full-Stack & Cloud Engineer'`)
- `tagline`
- `about.headline` and `about.paragraphs`
- `contact` (if your email, phone, or city changes)

---

## 12. Preparing for a Future Admin Dashboard / Database (Supabase, Firebase, or CMS)

All UI components read their data through a single abstraction layer:

- **Repository Interface:** `src/services/portfolioRepository.ts` (`PortfolioRepository`)
- **React Data Hook:** `src/hooks/usePortfolioData.ts` (`usePortfolioData()`)
- **Validation & Normalization:** `src/utils/validation.ts`
- **Sorting Logic:** `src/utils/sorting.ts`

When you are ready to connect a private admin dashboard or cloud database (such as Supabase, Firebase Firestore, or a headless CMS):

1. Keep every file in `src/components/` unchanged.
2. Implement a new repository (for example, `SupabasePortfolioRepository`) that satisfies the `PortfolioRepository` interface in `src/services/portfolioRepository.ts`.
3. Update `usePortfolioData.ts` to fetch from your authenticated database endpoint while continuing to pass results through the existing validation and sorting utilities.
4. Gate admin write routes behind proper server-side authentication so public visitors only have read access.
