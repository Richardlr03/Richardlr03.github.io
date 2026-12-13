/** Small square badge with an organisation's initials. Decorative: the name always follows. */
export function Monogram({ text, muted = false }: { text: string; muted?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex size-12 shrink-0 items-center justify-center rounded-control border border-outline-variant bg-surface-container font-label text-label-sm tracking-normal ${muted ? 'text-on-surface-variant' : 'text-primary'}`}
    >
      {text}
    </div>
  );
}
