import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { skills, spokenLanguages } from '../data/content';

export function SkillsSection() {
  return (
    <Section id="skills" heading="Skills">
      <div className="grid gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {skills.map(({ name, items }) => (
          <div key={name} className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <h3 className="font-label text-label-sm text-on-surface-variant md:text-label-md">
              {name}
            </h3>
            <TagList items={items} label={name} strong />
          </div>
        ))}
      </div>
      <p className="text-body-sm text-on-surface-variant">
        {spokenLanguages.label}: {spokenLanguages.items.join(', ')}
      </p>
    </Section>
  );
}
