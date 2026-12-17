import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { skills, spokenLanguages } from '../data/content';
import { useSkill, whereUsed } from '../skillFocus';

function SkillChip({ item }: { item: string }) {
  const { skill, setSkill } = useSkill();
  const on = skill === item;
  return (
    <li>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setSkill(on ? null : item)}
        className={`cursor-pointer rounded-sm border px-gutter-sm py-gutter-xs font-label text-label-sm transition-colors ${on ? 'border-primary bg-primary text-on-primary' : 'border-primary/70 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20'}`}
      >
        {item}
      </button>
    </li>
  );
}

function SkillGroupList({ name, items }: { name: string; items: string[] }) {
  // Skills used in a listed project or job become buttons; the rest stay plain tags.
  if (!items.some((item) => whereUsed(item).length)) {
    return <TagList items={items} label={name} strong />;
  }
  return (
    <ul aria-label={name} className="flex flex-wrap gap-gutter-xs md:gap-gutter-sm">
      {items.map((item) =>
        whereUsed(item).length ? (
          <SkillChip key={item} item={item} />
        ) : (
          <li
            key={item}
            className="rounded-sm border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-variant"
          >
            {item}
          </li>
        ),
      )}
    </ul>
  );
}

function UsedIn() {
  const { skill, setSkill } = useSkill();
  if (!skill) {
    return (
      <p className="text-body-sm text-on-surface-variant">
        Select a <span className="text-primary">green</span> skill to see where I&apos;ve
        used it.
      </p>
    );
  }
  return (
    <div className="card flex flex-col gap-gutter-sm border-primary/60 p-gutter-md md:flex-row md:items-center md:justify-between">
      <p className="text-body-md">
        <span className="font-label text-primary">{skill}</span> is used in{' '}
        {whereUsed(skill).map(({ id, label }, i, all) => (
          <span key={id}>
            <a
              href={`#${id}`}
              className="text-primary underline underline-offset-4 hover:text-secondary"
            >
              {label}
            </a>
            {i < all.length - 2 ? ', ' : i === all.length - 2 ? ' and ' : ''}
          </span>
        ))}
        .
      </p>
      <button
        type="button"
        onClick={() => setSkill(null)}
        className="w-fit cursor-pointer font-label text-label-md text-on-surface-variant transition-colors hover:text-primary"
      >
        Clear
      </button>
    </div>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" heading="Skills">
      <div aria-live="polite">
        <UsedIn />
      </div>
      <div data-stagger className="grid gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {skills.map(({ name, items }) => (
          <div key={name} className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <h3 className="font-label text-label-sm text-on-surface-variant md:text-label-md">
              {name}
            </h3>
            <SkillGroupList name={name} items={items} />
          </div>
        ))}
      </div>
      <p className="text-body-sm text-on-surface-variant">
        {spokenLanguages.label}: {spokenLanguages.items.join(', ')}
      </p>
    </Section>
  );
}
