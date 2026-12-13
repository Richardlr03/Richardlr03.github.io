import { ButtonLink, IconLink } from '../components/ButtonLink';
import { Icon } from '../components/Icon';
import { cvUrl, identity } from '../data/content';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col gap-gutter-md md:gap-gutter-lg md:pt-gutter-md"
    >
      <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
        <p className="inline-flex w-fit items-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-label text-label-sm text-primary md:px-gutter-md md:text-label-md">
          <Icon name="terminal" className="size-3.5" />
          {identity.status}
        </p>
        <h1
          id="hero-heading"
          className="font-headline text-display-lg-mobile text-balance md:text-display-lg"
        >
          {identity.name}
        </h1>
        <p className="text-title-md text-on-surface-variant md:font-headline md:text-title-lg">
          {identity.tagline}
        </p>
        <p className="max-w-prose text-body-md text-pretty text-on-surface-variant md:text-body-lg">
          {identity.intro}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs md:gap-gutter-md md:pt-gutter-sm">
        <ButtonLink href="#projects" label="View projects" size="lg" />
        <ButtonLink
          href={cvUrl}
          label="Download CV"
          icon="document"
          variant="secondary"
          size="lg"
        />
        <div className="flex gap-gutter-sm">
          <IconLink href={identity.github} label="GitHub" icon="github" />
          <IconLink href={identity.linkedin} label="LinkedIn" icon="linkedin" />
        </div>
      </div>
    </section>
  );
}
