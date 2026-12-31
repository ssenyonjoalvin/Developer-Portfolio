import { brandIcons, linkedinIcon, type BrandIconData } from '../../lib/icons';

interface BrandIconProps {
  name: string; // simple-icons key (e.g. "siSpring") or "linkedin"
  className?: string;
  title?: string; // when set, the icon is announced; otherwise decorative
}

export function BrandIcon({ name, className = 'h-4 w-4', title }: BrandIconProps) {
  const icon: BrandIconData | undefined = name === 'linkedin' ? linkedinIcon : brandIcons[name];
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={icon.path} />
    </svg>
  );
}
