import { ButtonLink } from '../components/ButtonLink';
import { Disclosure } from '../components/Disclosure';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { projectId, usesSkill, useSkill } from '../skillFocus';
import { projects, type Project } from '../data/content';

function Preview({ project }: { project: Project }) {
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-outline-variant bg-surface-container">
      {project.image ? (
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <span aria-hidden="true" className="font-label text-headline-md text-outline">
          <span className="text-primary">{'>_'}</span> {project.name.toLowerCase()}
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { skill } = useSkill();
  const details = [
    ['Problem', project.problem],
    ['What I built', project.built],
  ];

  return (
    <article
      id={projectId(project.name)}
      className={`card card-interactive group flex scroll-mt-24 flex-col overflow-hidden ${usesSkill(project.tags, skill) ? 'ring-2 ring-primary' : ''}`}
    >
      <Preview project={project} />
      <div className="flex grow flex-col gap-gutter-md p-gutter-md md:p-gutter-lg">
        <header className="flex flex-col gap-gutter-xs">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <h3 className="font-headline text-title-lg">{project.name}</h3>
            <span className="text-right font-label text-label-sm text-primary">
              {project.accent}
            </span>
          </div>
          <p className="text-body-sm text-on-surface-variant">{project.subtitle}</p>
        </header>
        <div className="rounded-control border-l-2 border-primary bg-primary/5 px-gutter-md py-gutter-sm">
          <p className="font-label text-label-sm text-primary">Result</p>
          <p className="text-body-sm text-pretty md:text-body-md">{project.result}</p>
        </div>
        <Disclosure showLabel="How I built it" hideLabel="Show less">
          <dl className="flex flex-col gap-gutter-sm">
            {details.map(([term, text]) => (
              <div key={term}>
                <dt className="font-label text-label-sm text-primary">{term}</dt>
                <dd className="text-body-sm text-pretty text-on-surface-variant md:text-body-md">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </Disclosure>
        <TagList items={project.tags} label="Technologies and skills" highlight={skill} />
        <footer className="mt-auto flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
          {project.links.map(({ label, url }, i) => (
            <ButtonLink
              key={url}
              href={url}
              label={label}
              context={`link for ${project.name}`}
              trailingIcon={i === 0 ? 'arrow' : undefined}
              variant={i === 0 ? 'primary' : 'secondary'}
              size="sm"
            />
          ))}
        </footer>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" heading="Projects">
      <div className="focus-group grid gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
