import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { about } from '../data/content';

export function AboutSection() {
  return (
    <Section id="about" heading="About">
      <div className="card flex flex-col gap-gutter-md p-gutter-md md:grid md:grid-cols-3 md:items-center md:gap-gutter-xl md:p-gutter-xl">
        <div className="flex aspect-square w-28 items-center justify-center overflow-hidden rounded-md border border-outline-variant bg-surface-container md:w-full">
          {about.photo ? (
            <img
              src={about.photo.src}
              alt={about.photo.alt}
              width={560}
              height={560}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="font-label text-headline-md text-primary md:text-display-lg"
            >
              {'>_'}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-gutter-sm md:col-span-2">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body-md text-pretty">
              <RichText>{paragraph}</RichText>
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
