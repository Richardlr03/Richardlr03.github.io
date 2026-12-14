import { Section } from '../components/Section';
import { awardYears } from '../data/content';

export function AwardsSection() {
  return (
    <Section id="awards" heading="Awards">
      <ol className="flex flex-col gap-gutter-lg border-l border-outline-variant pl-gutter-lg md:gap-gutter-xl md:pl-gutter-xl">
        {awardYears.map(({ year, awards }, i) => (
          <li key={year} className="relative flex flex-col gap-gutter-sm md:gap-gutter-md">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-gutter-lg size-3 -translate-x-1/2 rounded-full ring-4 ring-surface md:top-2.5 md:-left-gutter-xl ${i === 0 ? 'bg-primary' : 'bg-outline-variant'}`}
            />
            <h3 className="font-headline text-title-lg text-primary tabular-nums md:text-headline-md">
              {year}
            </h3>
            <ul className="grid gap-gutter-sm md:grid-cols-2 md:gap-gutter-md">
              {awards.map((award) => (
                <li key={award} className="card p-gutter-md text-body-md text-pretty md:text-title-md">
                  {award}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
