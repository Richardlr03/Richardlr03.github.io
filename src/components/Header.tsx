import { useEffect, useState } from 'react';
import { useActiveSection } from '../usePageEffects';
import { Icon } from './Icon';
import { ScrollProgress } from './ScrollProgress';

const links = [
  'experience',
  'projects',
  'leadership',
  'awards',
  'education',
  'skills',
  'about',
];

const linkClass =
  'font-label text-label-md text-on-surface-variant transition-colors hover:text-primary';

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant/70 bg-surface/75 backdrop-blur-md">
      <ScrollProgress />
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
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`relative py-gutter-xs ${linkClass} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-primary after:transition-transform ${active === id ? 'text-primary after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
            >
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
            className={`block py-3 ${linkClass}`}
          >
            {id}
          </a>
        ))}
      </nav>
    </header>
  );
}
