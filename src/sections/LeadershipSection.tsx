import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { BulletList } from '../components/BulletList';
import { Disclosure } from '../components/Disclosure';
import { Logo } from '../components/Logo';
import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { TagList } from '../components/TagList';
import { alsoInvolved, societies, type Society, type SocietyRole } from '../data/content';

const hasDetails = (role: SocietyRole) => Boolean(role.bullets?.length);

function RoleDot({ active, current }: { active: boolean; current?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-3 -left-gutter-sm -translate-x-1/2 rounded-full ring-4 ring-surface-container-low transition-colors md:-left-gutter-md ${current ? 'size-2.5' : 'size-2'} ${active ? 'bg-primary' : 'bg-outline-variant'}`}
    />
  );
}

function RoleText({ role, active }: { role: SocietyRole; active: boolean }) {
  return (
    <>
      <span className="flex shrink-0 items-center gap-gutter-sm">
        <span
          className={`text-left transition-colors ${active ? 'text-title-md text-on-surface' : 'text-body-sm text-on-surface-variant'}`}
        >
          {role.title}
        </span>
        {role.current && (
          <span className="rounded-sm border border-primary bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-primary">
            Current
          </span>
        )}
      </span>
      <span
        className={`font-label text-label-sm whitespace-nowrap tabular-nums transition-colors lg:text-right ${active ? 'text-primary' : 'text-outline'}`}
      >
        <RichText>{role.dates}</RichText>
      </span>
    </>
  );
}

const rowClass =
  'flex w-full flex-col gap-gutter-xs lg:flex-row lg:items-baseline lg:justify-between lg:gap-gutter-md';

function SocietyCard({ society }: { society: Society }) {
  const { roles } = society;
  const [selected, setSelected] = useState(() => Math.max(0, roles.findIndex(hasDetails)));
  const [open, setOpen] = useState(false);
  const pick = (i: number) => {
    setSelected(i);
    setOpen(true);
  };
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const selectable = roles.map((role, i) => (hasDetails(role) ? i : -1)).filter((i) => i >= 0);
  const active = roles[selected];

  // Arrow keys move between selectable roles, as in a standard tab list.
  const onKeyDown = (e: KeyboardEvent) => {
    const pos = selectable.indexOf(selected);
    const next = {
      ArrowDown: pos + 1,
      ArrowRight: pos + 1,
      ArrowUp: pos - 1,
      ArrowLeft: pos - 1,
      Home: 0,
      End: selectable.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = selectable[(next + selectable.length) % selectable.length];
    pick(target);
    tabs.current[target]?.focus();
  };

  return (
    <article className="card card-interactive flex flex-col gap-gutter-md p-gutter-md md:p-gutter-lg">
      <header className="flex items-start gap-gutter-sm md:gap-gutter-md">
        <Logo src={society.logo} />
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-lg text-balance">
            {society.short} — {society.name}
          </h3>
          <p className="text-body-sm text-pretty text-on-surface-variant">
            <RichText>{society.description}</RichText>
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-gutter-xs">
        {selectable.length > 1 && (
          <p className="font-label text-label-sm text-outline" aria-hidden="true">
            select a role
          </p>
        )}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={`${society.short} roles`}
          onKeyDown={onKeyDown}
          className="flex flex-col gap-gutter-xs border-l border-outline-variant pl-gutter-sm md:pl-gutter-md"
        >
          {roles.map((role, i) =>
            hasDetails(role) ? (
              <div key={role.title} role="presentation" className="relative">
                <RoleDot active={i === selected} current={role.current} />
                <button
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === selected}
                aria-controls={`${id}-panel`}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => pick(i)}
                className={`w-full cursor-pointer rounded-sm px-gutter-sm py-gutter-xs text-left transition-colors hover:bg-surface-container ${i === selected ? 'bg-surface-container' : ''}`}
              >
                <span className={rowClass}>
                  <RoleText role={role} active={i === selected} />
                </span>
              </button>
              </div>
            ) : (
              <div key={role.title} className="relative">
                <RoleDot active={false} current={role.current} />
                <div className={`px-gutter-sm py-gutter-xs ${rowClass}`}>
                  <RoleText role={role} active={false} />
                </div>
              </div>
            ),
          )}
        </div>
      </div>

      <p className="rounded-sm border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-primary md:px-gutter-md md:py-gutter-sm md:text-label-md">
        {society.impact}
      </p>

      {active?.bullets && (
        <Disclosure
          open={open}
          onOpenChange={setOpen}
          showLabel="What I did"
          hideLabel="Show less"
        >
          <div
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${selected}`}
            className="flex flex-col gap-gutter-xs"
          >
            <p className="font-label text-label-sm text-on-surface-variant">
              {`// ${active.title.toLowerCase()}`}
            </p>
            <BulletList items={active.bullets} compact />
          </div>
        </Disclosure>
      )}

      <footer className="mt-auto pt-gutter-xs">
        <TagList items={society.tags} label="Focus areas" />
      </footer>
    </article>
  );
}

export function LeadershipSection() {
  return (
    <Section id="leadership" heading="Leadership & Community">
      <div data-stagger className="focus-group grid items-start gap-gutter-md md:grid-cols-2 md:gap-gutter-lg">
        {societies.map((society) => (
          <SocietyCard key={society.short} society={society} />
        ))}
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-label text-label-sm text-on-surface-variant md:text-label-md">
          Also involved in
        </h3>
        {alsoInvolved.map(({ short, logo, name, role, dates, note }) => (
          <article key={short} className="card card-interactive flex items-start gap-gutter-md p-gutter-md md:items-center">
            <Logo src={logo} />
            <div className="flex grow flex-col gap-gutter-xs md:flex-row md:items-center md:justify-between md:gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="text-body-md md:text-title-md">
                  {short} — {name}
                </h4>
                <p className="text-body-sm text-primary">{role}</p>
                {note && (
                  <p className="text-body-sm text-on-surface-variant">
                    <RichText>{note}</RichText>
                  </p>
                )}
              </div>
              <p className="shrink-0 font-label text-label-sm text-on-surface-variant tabular-nums md:text-label-md">
                {dates}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
