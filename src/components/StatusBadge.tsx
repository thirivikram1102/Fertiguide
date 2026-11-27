import { AlertTriangle, ArrowUpCircle, CheckCircle2 } from 'lucide-react';
import { Language, NutrientStatus } from '../types/zerra';
import { UI_TEXT, t } from '../data/translations';

interface StatusBadgeProps {
  status: NutrientStatus;
  lang: Language;
  compact?: boolean;
}

export function StatusBadge({ status, lang, compact = false }: StatusBadgeProps) {
  if (status === 'LOW') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded border border-[#FCA5A5] bg-[#FEF2F2] font-semibold text-[#B91C1C] whitespace-nowrap shrink-0 ${
          compact ? 'px-1.5 py-0.5 text-xs' : 'px-2.5 py-0.5 text-xs'
        }`}
      >
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{compact ? 'LOW' : t(UI_TEXT.status.LOW, lang)}</span>
      </span>
    );
  }

  if (status === 'NORMAL') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded border border-[#86EFAC] bg-[#F0FDF4] font-semibold text-[#166534] whitespace-nowrap shrink-0 ${
          compact ? 'px-1.5 py-0.5 text-xs' : 'px-2.5 py-0.5 text-xs'
        }`}
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{compact ? 'NORMAL' : t(UI_TEXT.status.NORMAL, lang)}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded border border-[#FCD34D] bg-[#FEFCE8] font-semibold text-[#A16207] whitespace-nowrap shrink-0 ${
        compact ? 'px-1.5 py-0.5 text-xs' : 'px-2.5 py-0.5 text-xs'
      }`}
    >
      <ArrowUpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? 'HIGH' : t(UI_TEXT.status.HIGH, lang)}</span>
    </span>
  );
}
