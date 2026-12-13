import { useEffect, useState } from 'react';
import { Icon } from './Icon';

const links = [
  'experience',
  'projects',
  'leadership',
  'awards',
  'education',
  'skills',
  'about',
  'contact',
];

const linkClass = (id: string) =>
  `font-label text-label-md transition-colors ${id === 'contact' ? 'text-primary hover:text-secondary' : 'text-on-surface-variant hover:text-primary'}`;

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-gutter-sm px-gutter-md md:h-16 md:px-gutter-xl">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm transition-colors hover:text-primary"
        >
          <span aria-hidden="true" className="font-label text-label-md text-primary">
            {'>_'}
          </span>
          <span className="text-title-md">richard.tam</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-gutter-lg lg:flex">
          {links.map((id) => (
            <a key={id} href={`#${id}`} className={linkClass(id)}>
              {id}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="inline-flex size-11 items-center justify-center rounded-control border border-outline-variant bg-surface-container-low text-on-surface-variant transition-colors hover:border-primary hover:text-primary lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm md:px-gutter-xl lg:hidden"
      >
        {links.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            className={`block py-3 ${linkClass(id)}`}
          >
            {id}
          </a>
        ))}
      </nav>
    </header>
  );
}
