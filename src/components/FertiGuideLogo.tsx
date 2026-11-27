import { Leaf } from 'lucide-react';

interface FertiGuideLogoProps {
  size?: 'sm' | 'md';
}

export function FertiGuideLogo({ size = 'md' }: FertiGuideLogoProps) {
  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const textClass = size === 'sm' ? 'text-lg' : 'text-2xl';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <Leaf className={`${iconClass} text-[#166534] shrink-0`} strokeWidth={2} aria-hidden="true" />
      <span className={`font-bold tracking-wide text-[#14532D] ${textClass}`}>
        FERTIGUIDE
      </span>
    </span>
  );
}
