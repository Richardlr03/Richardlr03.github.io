interface Props {
  items: string[];
  label: string;
  /** Brighter text, used where the tags are the main content. */
  strong?: boolean;
}

export function TagList({ items, label, strong = false }: Props) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-gutter-xs md:gap-gutter-sm">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-sm border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm transition-colors hover:border-primary/60 hover:text-primary ${strong ? 'text-on-surface' : 'text-on-surface-variant'}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
