import { Mail } from 'lucide-react';
import type { SocialKey } from '../../types';
import { BrandIcon } from './BrandIcon';

export function SocialIcon({ k, className = 'h-4 w-4' }: { k: SocialKey; className?: string }) {
  if (k === 'github') return <BrandIcon name="siGithub" className={className} />;
  if (k === 'linkedin') return <BrandIcon name="linkedin" className={className} />;
  return <Mail className={className} aria-hidden="true" />;
}
