import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { education } from '../data/content';

export function EducationSection() {
  return (
    <Section id="education" heading="Education">
      <div className="grid gap-gutter-sm md:grid-cols-2 md:gap-gutter-md">
        {education.map(({ institution, qualification, dates, note }) => (
          <article
            key={institution}
            className="card flex flex-col gap-gutter-xs p-gutter-md md:p-gutter-lg"
          >
            <h3 className="font-headline text-title-lg">{institution}</h3>
            <p className="text-body-md text-on-surface-variant">{qualification}</p>
            {dates && (
              <p className="font-label text-label-sm text-primary tabular-nums">{dates}</p>
            )}
            {note && (
              <p className="text-body-sm text-on-surface-variant">
                <RichText>{note}</RichText>
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
