import { BulletList } from '../components/BulletList';
import { Monogram } from '../components/Monogram';
import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { alsoInvolved, societies, type Society, type SocietyRole } from '../data/content';

function RoleTimeline({ roles }: { roles: SocietyRole[] }) {
  return (
    <ol className="flex flex-col gap-gutter-sm border-l border-outline-variant pl-gutter-md md:pl-gutter-lg">
      {roles.map(({ title, dates, current }) => (
        <li
          key={title}
          className="relative flex flex-col gap-gutter-xs lg:flex-row lg:items-baseline lg:justify-between lg:gap-gutter-md"
        >
          <span
            aria-hidden="true"
            className={`absolute top-2 -left-gutter-md -translate-x-1/2 rounded-full ring-4 ring-surface-container-low md:-left-gutter-lg ${current ? 'size-2.5 bg-primary' : 'size-2 bg-outline-variant'}`}
          />
          <span className="flex shrink-0 items-center gap-gutter-sm">
            <span className={current ? 'text-title-md' : 'text-body-sm text-on-surface-variant'}>
              {title}
            </span>
            {current && (
              <span className="rounded-sm border border-primary bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-primary">
                Current
              </span>
            )}
          </span>
          <span
            className={`font-label text-label-sm tabular-nums lg:text-right ${current ? 'text-primary' : 'text-outline'}`}
          >
            <RichText>{dates}</RichText>
          </span>
        </li>
      ))}
    </ol>
  );
}

function SocietyCard({ society }: { society: Society }) {
  return (
    <article className="card flex flex-col gap-gutter-md p-gutter-md md:p-gutter-lg">
      <header className="flex items-start gap-gutter-sm md:gap-gutter-md">
        <Monogram text={society.short} />
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-lg text-balance">
            {society.short} — {society.name}
          </h3>
          <p className="text-body-sm text-pretty text-on-surface-variant">
            <RichText>{society.description}</RichText>
          </p>
        </div>
      </header>
      <RoleTimeline roles={society.roles} />
      <p className="rounded-sm border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-primary md:px-gutter-md md:py-gutter-sm md:text-label-md">
        {society.impact}
      </p>
      <BulletList items={society.bullets} compact />
      <footer className="mt-auto pt-gutter-xs">
        <TagList items={society.tags} label="Focus areas" />
      </footer>
    </article>
  );
}

export function LeadershipSection() {
  return (
    <Section id="leadership" heading="Leadership & Community">
      <div className="grid gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {societies.map((society) => (
          <SocietyCard key={society.short} society={society} />
        ))}
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-label text-label-sm text-on-surface-variant md:text-label-md">
          Also involved in
        </h3>
        {alsoInvolved.map(({ short, name, role, dates, note }) => (
          <article key={short} className="card flex items-start gap-gutter-md p-gutter-md md:items-center">
            <Monogram text={short} muted />
            <div className="flex grow flex-col gap-gutter-xs md:flex-row md:items-center md:justify-between md:gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="text-body-md md:text-title-md">
                  {short} — {name}
                </h4>
                <p className="text-body-sm text-primary">{role}</p>
                {note && (
                  <p className="text-body-sm text-on-surface-variant">
                    <RichText>{note}</RichText>
                  </p>
                )}
              </div>
              <p className="shrink-0 font-label text-label-sm text-on-surface-variant tabular-nums md:text-label-md">
                {dates}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
