import { RichText } from './RichText';

export function BulletList({ items, compact = false }: { items: string[]; compact?: boolean }) {
  return (
    <ul
      className={`flex list-disc flex-col gap-gutter-xs pl-gutter-md text-body-sm text-on-surface-variant ${compact ? '' : 'md:text-body-md'}`}
    >
      {items.map((item) => (
        <li key={item} className="text-pretty">
          <RichText>{item}</RichText>
        </li>
      ))}
    </ul>
  );
}
