import { ButtonLink } from '../components/ButtonLink';
import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { projects, type Project } from '../data/content';

function Preview({ project }: { project: Project }) {
  return (
    <div className="flex aspect-video items-center justify-center overflow-hidden border-b border-outline-variant bg-surface-container">
      {project.image ? (
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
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
  const details = [
    ['Problem', project.problem],
    ['What I built', project.built],
    ['Result', project.result],
  ];

  return (
    <article className="card flex flex-col overflow-hidden transition-colors hover:border-outline">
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
        <TagList items={project.tags} label="Technologies and skills" />
        <footer className="mt-auto flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
          {project.liveUrl && (
            <ButtonLink
              href={project.liveUrl}
              label="Live"
              context={`site for ${project.name}`}
              trailingIcon="arrow"
              size="sm"
            />
          )}
          {project.codeUrl && (
            <ButtonLink
              href={project.codeUrl}
              label="Code"
              context={`for ${project.name}`}
              variant="secondary"
              size="sm"
            />
          )}
          {project.linkNote && (
            <p className="text-body-sm">
              <RichText>{project.linkNote}</RichText>
            </p>
          )}
        </footer>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" heading="Projects">
      <div className="grid gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
