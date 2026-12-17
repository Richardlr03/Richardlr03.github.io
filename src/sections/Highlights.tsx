import { CodeforcesCard } from '../components/CodeforcesCard';
import { RichText } from '../components/RichText';
import { highlights } from '../data/content';

export function Highlights() {
  return (
    <section aria-label="Highlights" data-reveal>
      <ul data-stagger className="focus-group grid gap-gutter-sm md:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] md:gap-gutter-md">
        {highlights.map(({ value, label }) => (
          <li
            key={label}
            className="card card-interactive relative flex items-baseline justify-between gap-gutter-md overflow-hidden p-gutter-md md:flex-col md:justify-start md:gap-gutter-xs md:p-gutter-lg"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
            />
            <p className="text-gradient font-headline text-title-lg text-balance tabular-nums md:text-headline-md">
              {value}
            </p>
            <p className="text-right text-body-sm text-on-surface-variant md:text-left">
              <RichText>{label}</RichText>
            </p>
          </li>
        ))}
        <CodeforcesCard />
      </ul>
    </section>
  );
}
