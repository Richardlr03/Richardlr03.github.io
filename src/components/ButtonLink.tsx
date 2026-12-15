import { Icon, type IconName } from './Icon';

const variants = {
  primary:
    'bg-primary text-on-primary shadow-[0_0_24px_-6px] shadow-primary/60 hover:bg-secondary hover:shadow-primary/80',
  secondary:
    'border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary hover:bg-surface-container',
};

const sizes = {
  sm: 'gap-gutter-xs px-gutter-md py-2',
  md: 'gap-gutter-sm px-gutter-md py-2.5',
  lg: 'gap-gutter-sm px-gutter-md py-2.5 md:px-gutter-lg md:py-3',
};

interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

const buttonClass = ({ variant = 'primary', size = 'md' }: ButtonStyle = {}) =>
  `inline-flex items-center justify-center rounded-control text-label-lg transition-[color,background-color,border-color,box-shadow,translate] hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]}`;

interface Props extends ButtonStyle {
  href: string;
  label: string;
  /** Extra context for screen readers, e.g. the project name. */
  context?: string;
  icon?: IconName;
  trailingIcon?: IconName;
}

export function ButtonLink({ href, label, context, icon, trailingIcon, ...style }: Props) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={buttonClass(style)}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {icon && <Icon name={icon} className="size-4" />}
      <span>
        {label}
        {context && <span className="sr-only"> {context}</span>}
      </span>
      {trailingIcon && <Icon name={trailingIcon} className="size-4" />}
    </a>
  );
}

export function IconLink({ href, label, icon }: { href: string; label: string; icon: IconName }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-control border border-outline-variant bg-surface-container-low text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
    >
      <Icon name={icon} />
    </a>
  );
}
