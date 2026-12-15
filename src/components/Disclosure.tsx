import { useId, useState, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  showLabel?: string;
  hideLabel?: string;
  /** Pass both to control it from outside. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Content that stays folded away until the reader asks for it. */
export function Disclosure({
  children,
  showLabel = 'Show details',
  hideLabel = 'Hide details',
  open,
  onOpenChange,
}: Props) {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const id = useId();
  const toggle = () => (onOpenChange ?? setOwnOpen)(!isOpen);

  return (
    <div className="flex flex-col">
      <div
        id={id}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pb-gutter-sm">{children}</div>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={toggle}
        className="group inline-flex w-fit cursor-pointer items-center gap-gutter-xs rounded-sm py-gutter-xs font-label text-label-md text-primary transition-colors hover:text-secondary"
      >
        <span>{isOpen ? hideLabel : showLabel}</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-4 fill-current transition-transform duration-300 ${isOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'}`}
        >
          <path d="M12 15.4 6 9.4 7.4 8l4.6 4.6L16.6 8 18 9.4z" />
        </svg>
      </button>
    </div>
  );
}
