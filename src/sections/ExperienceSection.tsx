import { BulletList } from '../components/BulletList';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { experience } from '../data/content';

export function ExperienceSection() {
  return (
    <Section id="experience" heading="Experience">
      <div className="flex flex-col gap-gutter-md border-outline-variant md:gap-gutter-lg md:border-l md:pl-gutter-xl">
        {experience.map((job, i) => (
          <article
            key={job.company}
            className="card relative flex flex-col gap-gutter-sm p-gutter-md md:gap-gutter-md md:p-gutter-lg"
          >
            <span
              aria-hidden="true"
              className={`absolute top-7 -left-gutter-xl hidden size-3 -translate-x-1/2 rounded-full ring-4 ring-surface md:block ${i === 0 ? 'bg-primary' : 'bg-outline-variant'}`}
            />
            <header className="flex flex-col-reverse gap-gutter-xs md:flex-row md:items-baseline md:justify-between md:gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg">{job.role}</h3>
                <p className="text-body-sm text-primary md:text-title-md">{job.company}</p>
              </div>
              <p className="shrink-0 font-label text-label-sm text-on-surface-variant tabular-nums md:text-label-md">
                {job.dates}
              </p>
            </header>
            <p className="text-body-md text-pretty">{job.summary}</p>
            <BulletList items={job.bullets} />
            <TagList items={job.tags} label="Technologies and skills" />
          </article>
        ))}
      </div>
    </Section>
  );
}
