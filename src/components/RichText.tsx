const TODO_PATTERN = /(\(TODO[^)]*\)|TODO.*$)/;

/** Renders text as written, highlighting any TODO so it is easy to spot. */
export function RichText({ children }: { children: string }) {
  return children.split(TODO_PATTERN).map((part, i) =>
    TODO_PATTERN.test(part) ? (
      <mark key={i} className="bg-transparent text-tertiary">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
