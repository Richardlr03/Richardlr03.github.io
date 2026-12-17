import { ButtonLink, IconLink } from '../components/ButtonLink';
import { Icon } from '../components/Icon';
import { TypedRoles } from '../components/TypedRoles';
import { about, cvUrl, identity } from '../data/content';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col-reverse gap-gutter-lg md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-gutter-xl md:pt-gutter-md"
    >
      <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
          <p className="rise inline-flex w-fit items-center gap-gutter-xs rounded-full border border-primary/40 bg-primary/10 px-gutter-sm py-gutter-xs font-label text-label-sm text-primary md:px-gutter-md md:text-label-md">
            <span aria-hidden="true" className="relative mr-0.5 flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="cursor-blink">{identity.status}</span>
          </p>
          <h1
            id="hero-heading"
            className="rise text-gradient font-headline text-display-lg-mobile text-balance [animation-delay:80ms] md:text-display-lg"
          >
            {identity.name}
          </h1>
          <p className="rise min-h-6 text-title-md text-on-surface [animation-delay:160ms] md:min-h-7 md:font-headline md:text-title-lg">
            <TypedRoles roles={identity.tagline.split(' · ')} full={identity.tagline} />
          </p>
          <p className="rise max-w-prose text-body-md text-pretty text-on-surface-variant [animation-delay:240ms] md:text-body-lg">
            {identity.intro}
          </p>
        </div>

        <div className="rise flex flex-wrap items-center gap-gutter-sm pt-gutter-xs [animation-delay:320ms] md:gap-gutter-md md:pt-gutter-sm">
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
      </div>

      <div className="rise relative w-fit [animation-delay:120ms]">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-linear-to-br from-primary/40 via-secondary/10 to-transparent blur-2xl"
        />
        <div className="relative rounded-full bg-linear-to-br from-primary via-secondary/60 to-outline-variant p-[3px]">
          <img
            src={about.photo.src}
            alt={about.photo.alt}
            width={400}
            height={400}
            fetchPriority="high"
            className="size-24 rounded-full border-4 border-surface object-cover md:size-60 lg:size-72"
          />
        </div>
        <Icon
          name="terminal"
          className="absolute right-0 bottom-0 size-9 rounded-full border border-primary/50 bg-surface-container p-2 text-primary md:right-4 md:bottom-4 md:size-11 md:p-2.5"
        />
      </div>
    </section>
  );
}
