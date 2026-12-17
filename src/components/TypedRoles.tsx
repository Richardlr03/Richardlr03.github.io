import { useEffect, useState } from 'react';

/**
 * Types each role, pauses, deletes it and moves to the next.
 * Screen readers get the full list once; reduced motion shows it statically.
 */
export function TypedRoles({ roles, full }: { roles: string[]; full: string }) {
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const word = roles[index];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((index + 1) % roles.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles, reduced]);

  if (reduced) return <>{full}</>;

  return (
    <>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        <span className="text-primary">{'> '}</span>
        {text}
        <span className="ml-0.5 inline-block w-[0.55ch] animate-pulse bg-primary align-[-0.15em]">
          &nbsp;
        </span>
      </span>
    </>
  );
}
