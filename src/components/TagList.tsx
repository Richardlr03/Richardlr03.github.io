interface Props {
  items: string[];
  label: string;
  /** Brighter text, used where the tags are the main content. */
  strong?: boolean;
  /** A tag to light up, e.g. the skill selected in the Skills section. */
  highlight?: string | null;
}

export function TagList({ items, label, strong = false, highlight = null }: Props) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-gutter-xs md:gap-gutter-sm">
      {items.map((item) => {
        const lit = highlight !== null && item.toLowerCase() === highlight.toLowerCase();
        return (
          <li
            key={item}
            className={`rounded-sm border px-gutter-sm py-gutter-xs font-label text-label-sm transition-colors ${lit ? 'border-primary bg-primary text-on-primary' : `border-outline-variant bg-surface-container hover:border-primary/60 hover:text-primary ${strong ? 'text-on-surface' : 'text-on-surface-variant'}`}`}
          >
            {item}
          </li>
        );
      })}
    </ul>
  );
}
