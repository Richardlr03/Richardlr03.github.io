import { createContext, useContext, useState, type ReactNode } from 'react';
import { experience, projects } from './data/content';

export const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const experienceId = (company: string) => `exp-${slug(company)}`;
export const projectId = (name: string) => `project-${slug(name)}`;

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Where a skill appears in my projects and jobs, worked out from their tags. */
export function whereUsed(skill: string) {
  return [
    ...projects
      .filter((p) => p.tags.some((t) => same(t, skill)))
      .map((p) => ({ id: projectId(p.name), label: p.name })),
    ...experience
      .filter((j) => j.tags.some((t) => same(t, skill)))
      .map((j) => ({ id: experienceId(j.company), label: j.company })),
  ];
}

export const usesSkill = (tags: string[], skill: string | null) =>
  skill !== null && tags.some((t) => same(t, skill));

const SkillContext = createContext<{
  skill: string | null;
  setSkill: (skill: string | null) => void;
}>({ skill: null, setSkill: () => {} });

export function SkillProvider({ children }: { children: ReactNode }) {
  const [skill, setSkill] = useState<string | null>(null);
  return <SkillContext.Provider value={{ skill, setSkill }}>{children}</SkillContext.Provider>;
}

export const useSkill = () => useContext(SkillContext);
