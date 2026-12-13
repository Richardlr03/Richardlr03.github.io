import { ButtonLink, buttonClass } from '../components/ButtonLink';
import { RichText } from '../components/RichText';
import { Section } from '../components/Section';
import { contact, identity } from '../data/content';

const fieldClass =
  'w-full rounded-control border border-outline bg-surface-container-lowest px-gutter-md py-3 font-body text-[16px] leading-6 font-normal tracking-normal text-on-surface transition-colors focus:border-primary md:text-[15px]';

const labelClass = 'flex flex-col gap-gutter-xs font-label text-label-md text-on-surface-variant';

function ContactForm() {
  const enabled = Boolean(contact.formEndpoint);

  return (
    <form
      action={contact.formEndpoint}
      method="post"
      aria-label="Contact"
      className="card p-gutter-md md:col-span-3 md:p-gutter-lg"
    >
      <fieldset
        disabled={!enabled}
        aria-describedby={enabled ? undefined : 'form-note'}
        className="flex flex-col gap-gutter-md"
      >
        <label className={labelClass}>
          Name
          <input name="name" type="text" required autoComplete="name" className={fieldClass} />
        </label>
        <label className={labelClass}>
          Message
          <textarea name="message" rows={4} required className={fieldClass} />
        </label>
        <button
          type="submit"
          className={`${buttonClass({ size: 'lg' })} w-full disabled:pointer-events-none disabled:opacity-40 md:w-fit`}
        >
          Send message
        </button>
        {!enabled && (
          <p id="form-note" className="text-body-sm">
            <RichText>{contact.formNote}</RichText>
          </p>
        )}
      </fieldset>
    </form>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" heading={contact.heading}>
      <div className="flex flex-col gap-gutter-md md:grid md:grid-cols-5 md:items-start md:gap-gutter-xl">
        <div className="flex flex-wrap gap-gutter-sm md:col-span-2">
          <ButtonLink href={identity.linkedin} label="LinkedIn" icon="linkedin" variant="secondary" />
          <ButtonLink href={identity.github} label="GitHub" icon="github" variant="secondary" />
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
