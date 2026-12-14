import type { ReactNode } from 'react';

interface Props {
  /** Most recent first; the first entry is highlighted. */
  entries: { label: string; content: ReactNode }[];
}

/** Vertical timeline with a date heading above each entry. */
export function Timeline({ entries }: Props) {
  return (
    <ol className="flex flex-col gap-gutter-lg border-l border-outline-variant pl-gutter-lg md:gap-gutter-xl md:pl-gutter-xl">
      {entries.map(({ label, content }, i) => (
        <li key={label} className="relative flex flex-col gap-gutter-sm md:gap-gutter-md">
          <span
            aria-hidden="true"
            className={`absolute top-2 -left-gutter-lg size-3 -translate-x-1/2 rounded-full ring-4 ring-surface md:top-2.5 md:-left-gutter-xl ${i === 0 ? 'bg-primary' : 'bg-outline-variant'}`}
          />
          <h3 className="font-headline text-title-lg text-primary tabular-nums md:text-headline-md">
            {label}
          </h3>
          {content}
        </li>
      ))}
    </ol>
  );
}
