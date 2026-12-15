import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { Timeline } from '../components/Timeline';
import { education } from '../data/content';

export function EducationSection() {
  return (
    <Section id="education" heading="Education">
      <Timeline
        entries={education.map(({ institution, qualification, dates, note }) => ({
          label: dates,
          content: (
            <article className="card card-interactive flex flex-col gap-gutter-xs p-gutter-md md:p-gutter-lg">
              <h4 className="font-headline text-title-lg">{institution}</h4>
              <p className="text-body-md text-on-surface-variant">{qualification}</p>
              {note && (
                <p className="text-body-md text-on-surface-variant">
                  <RichText>{note}</RichText>
                </p>
              )}
            </article>
          ),
        }))}
      />
    </Section>
  );
}
