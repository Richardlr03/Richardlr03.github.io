import { Section } from '../components/Section';
import { Timeline } from '../components/Timeline';
import { awardYears } from '../data/content';

export function AwardsSection() {
  return (
    <Section id="awards" heading="Awards">
      <Timeline
        entries={awardYears.map(({ year, awards }) => ({
          label: year,
          content: (
            <ul data-stagger className="focus-group grid gap-gutter-sm md:grid-cols-2 md:gap-gutter-md">
              {awards.map((award) => (
                <li key={award} className="card card-interactive p-gutter-md text-body-md text-pretty md:text-title-md">
                  {award}
                </li>
              ))}
            </ul>
          ),
        }))}
      />
    </Section>
  );
}
