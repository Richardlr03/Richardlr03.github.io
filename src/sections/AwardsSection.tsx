import { Section } from '../components/Section';
import { awards } from '../data/content';

export function AwardsSection() {
  return (
    <Section id="awards" heading="Awards">
      <ul className="grid gap-gutter-sm md:grid-cols-2 md:gap-gutter-md lg:grid-cols-3">
        {awards.map(({ title, detail }) => (
          <li
            key={title}
            className="card flex items-center justify-between gap-gutter-md p-gutter-md md:flex-col md:items-start md:gap-gutter-xs"
          >
            <p className="text-body-md text-pretty md:text-title-md">{title}</p>
            {detail && (
              <p className="text-right font-label text-label-sm text-primary tabular-nums md:text-left">
                {detail}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
