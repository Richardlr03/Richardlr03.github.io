import { Disclosure } from '../components/Disclosure';
import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { about } from '../data/content';

export function AboutSection() {
  const [first, ...rest] = about.paragraphs;
  return (
    <Section id="about" heading="About">
      <div className="card relative flex flex-col gap-gutter-sm overflow-hidden p-gutter-md md:p-gutter-xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-4 font-headline text-[160px] leading-none text-primary/10 select-none"
        >
          &rdquo;
        </span>
        <p className="relative max-w-prose text-body-lg text-pretty md:font-headline md:text-headline-md">
          <RichText>{first}</RichText>
        </p>
        {rest.length > 0 && (
          <Disclosure showLabel="Read more" hideLabel="Show less">
            <div className="flex max-w-prose flex-col gap-gutter-sm pt-gutter-xs">
              {rest.map((paragraph) => (
                <p key={paragraph} className="text-body-md text-pretty text-on-surface-variant">
                  <RichText>{paragraph}</RichText>
                </p>
              ))}
            </div>
          </Disclosure>
        )}
      </div>
    </Section>
  );
}
