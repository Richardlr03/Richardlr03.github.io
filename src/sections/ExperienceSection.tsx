import { BulletList } from '../components/BulletList';
import { Disclosure } from '../components/Disclosure';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { experience } from '../data/content';
import { experienceId, usesSkill, useSkill } from '../skillFocus';

export function ExperienceSection() {
  const { skill } = useSkill();
  return (
    <Section id="experience" heading="Experience">
      <div data-stagger className="focus-group relative flex flex-col gap-gutter-md md:gap-gutter-lg md:pl-gutter-xl">
        <span
          aria-hidden="true"
          className="absolute top-7 bottom-0 left-0 hidden w-px bg-linear-to-b from-primary via-outline-variant to-transparent md:block"
        />
        {experience.map((job, i) => (
          <article
            key={job.company}
            id={experienceId(job.company)}
            className={`card card-interactive relative flex scroll-mt-24 flex-col gap-gutter-sm p-gutter-md md:gap-gutter-md md:p-gutter-lg ${usesSkill(job.tags, skill) ? 'ring-2 ring-primary' : ''}`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-7 -left-gutter-xl hidden size-3 -translate-x-1/2 rounded-full ring-4 ring-surface md:block ${i === 0 ? 'bg-primary shadow-[0_0_14px_3px] shadow-primary/50' : 'bg-outline-variant'}`}
            />
            <header className="flex flex-col-reverse gap-gutter-xs md:flex-row md:items-baseline md:justify-between md:gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg">{job.role}</h3>
                <p className="text-body-sm text-primary md:text-title-md">{job.company}</p>
              </div>
              <p className="w-fit shrink-0 rounded-full border border-outline-variant bg-surface-container px-gutter-sm py-0.5 font-label text-label-sm text-on-surface-variant tabular-nums md:text-label-md">
                {job.dates}
              </p>
            </header>
            <p className="text-body-md text-pretty">{job.summary}</p>
            <TagList items={job.tags} label="Technologies and skills" highlight={skill} />
            {job.bullets.length > 0 && (
              <Disclosure showLabel="What I did" hideLabel="Show less">
                <BulletList items={job.bullets} />
              </Disclosure>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
