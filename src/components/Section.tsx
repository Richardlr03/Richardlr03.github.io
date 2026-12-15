import type { ReactNode } from 'react';

interface Props {
  id: string;
  heading: string;
  children: ReactNode;
}

export function Section({ id, heading, children }: Props) {
  return (
    <section
      id={id}
      data-reveal
      aria-labelledby={`${id}-heading`}
      className="flex scroll-mt-20 flex-col gap-gutter-md md:scroll-mt-24 md:gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <span aria-hidden="true" className="font-label text-label-sm text-primary md:text-label-md">
          {`// ${id}`}
        </span>
        <div className="flex items-center gap-gutter-md">
          <h2
            id={`${id}-heading`}
            className="font-headline text-headline-lg-mobile md:text-headline-lg"
          >
            {heading}
          </h2>
          <span
            aria-hidden="true"
            className="h-px grow bg-linear-to-r from-primary/50 via-outline-variant to-transparent"
          />
        </div>
      </div>
      {children}
    </section>
  );
}
