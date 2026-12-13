import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { about } from '../data/content';

export function AboutSection() {
  return (
    <Section id="about" heading="About">
      <div className="card flex flex-col gap-gutter-md p-gutter-md md:grid md:grid-cols-3 md:items-center md:gap-gutter-xl md:p-gutter-xl">
        <img
          src={about.photo.src}
          alt={about.photo.alt}
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
          className="aspect-square w-28 rounded-md border border-outline-variant object-cover md:w-full"
        />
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
