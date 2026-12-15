/** Organisation logo on a white tile. Decorative: the organisation's name always follows. */
export function Logo({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      width={56}
      height={56}
      loading="lazy"
      decoding="async"
      className="size-14 shrink-0 rounded-control bg-white p-1"
    />
  );
}
