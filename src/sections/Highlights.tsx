import { RichText } from '../components/RichText';
import { highlights } from '../data/content';

export function Highlights() {
  return (
    <section aria-label="Highlights">
      <ul className="grid gap-gutter-sm md:grid-cols-2 md:gap-gutter-md lg:grid-cols-4">
        {highlights.map(({ value, label }) => (
          <li
            key={label}
            className="card flex items-baseline justify-between gap-gutter-md p-gutter-md md:flex-col md:justify-start md:gap-gutter-xs md:p-gutter-lg"
          >
            <p className="font-headline text-title-lg text-balance text-primary tabular-nums md:text-headline-md">
              {value}
            </p>
            <p className="text-right text-body-sm text-on-surface-variant md:text-left">
              <RichText>{label}</RichText>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
