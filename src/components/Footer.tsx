import { identity } from '../data/content';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-gutter-md px-gutter-md py-gutter-lg font-label text-label-sm md:px-gutter-xl md:py-gutter-xl">
        <p className="text-on-surface-variant md:text-label-md">
          © {new Date().getFullYear()} {identity.name}
        </p>
        <a href="#top" className="py-gutter-xs text-outline transition-colors hover:text-primary">
          back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
