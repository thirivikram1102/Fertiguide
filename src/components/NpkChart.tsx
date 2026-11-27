import { Language, NutrientEvaluation } from '../types/zerra';

interface NpkComparisonChartProps {
  nitrogen: NutrientEvaluation;
  phosphorus: NutrientEvaluation;
  potassium: NutrientEvaluation;
  lang: Language;
}

export function NpkComparisonChart({
  nitrogen,
  phosphorus,
  potassium,
  lang,
}: NpkComparisonChartProps) {
  const items = [
    {
      label: lang === 'ta' ? 'தழைச்சத்து (N)' : 'Nitrogen (N)',
      evalData: nitrogen,
    },
    {
      label: lang === 'ta' ? 'மணிச்சத்து (P)' : 'Phosphorus (P)',
      evalData: phosphorus,
    },
    {
      label: lang === 'ta' ? 'சாம்பல்சத்து (K)' : 'Potassium (K)',
      evalData: potassium,
    },
  ];

  return (
    <div className="space-y-5">
      {items.map(({ label, evalData }) => {
        const { normalizedKgHa, thresholdUsed, status } = evalData;
        const scaleMax = Math.max(thresholdUsed.highMin * 1.35, normalizedKgHa * 1.15, 10);
        const lowPct = Math.min(100, (thresholdUsed.lowMax / scaleMax) * 100);
        const highPct = Math.min(100, (thresholdUsed.highMin / scaleMax) * 100);
        const valuePct = Math.min(100, Math.max(1.5, (normalizedKgHa / scaleMax) * 100));

        const barColor =
          status === 'LOW'
            ? 'bg-[#DC2626]'
            : status === 'NORMAL'
            ? 'bg-[#16A34A]'
            : 'bg-[#D97706]';

        return (
          <div key={evalData.nutrient} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span className="font-semibold text-[#0F3D22]">{label}</span>
              <span className="font-mono-tabular text-xs text-[#475569]">
                {normalizedKgHa.toFixed(1)} kg/ha{' '}
                <span className="text-[#94A3B8]">
                  ({lang === 'ta' ? 'தேவை' : 'Optimal'}: {thresholdUsed.lowMax}–
                  {thresholdUsed.highMin} kg/ha)
                </span>
              </span>
            </div>

            <div
              className="relative h-5 w-full overflow-hidden border border-[#D1D5DB] bg-[#F9FAFB]"
              role="img"
              aria-label={`${label}: ${normalizedKgHa} kg/ha (${status})`}
            >
              {/* Sufficiency Zone Background Band */}
              <div
                className="absolute inset-y-0 bg-[#DCFCE7] border-x border-[#86EFAC]"
                style={{
                  left: `${lowPct}%`,
                  width: `${Math.max(0, highPct - lowPct)}%`,
                }}
                title={`${lang === 'ta' ? 'சாதாரண வரம்பு' : 'Normal range'}: ${thresholdUsed.lowMax}–${thresholdUsed.highMin} kg/ha`}
              />

              {/* Actual Nutrient Fill Bar */}
              <div
                className={`relative z-10 h-full ${barColor}`}
                style={{ width: `${valuePct}%`, opacity: 0.85 }}
              />
            </div>

            <div className="flex justify-between text-xs tabular-nums text-[#4B5563]">
              <span>0</span>
              <span>
                {lang === 'ta' ? 'குறைந்தபட்சம்' : 'Min'}: {thresholdUsed.lowMax}
              </span>
              <span>
                {lang === 'ta' ? 'அதிகபட்சம்' : 'Max'}: {thresholdUsed.highMin}
              </span>
              <span>{Math.round(scaleMax)} kg/ha</span>
            </div>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#4B5563]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 border border-[#86EFAC] bg-[#DCFCE7]" />
          {lang === 'ta' ? 'பயிர் சாதாரண வரம்பு (Normal Band)' : 'Crop Sufficiency Band (Normal)'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 bg-[#DC2626]" />
          {lang === 'ta' ? 'குறைவு (LOW)' : 'Deficient (LOW)'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 bg-[#16A34A]" />
          {lang === 'ta' ? 'சாதாரண நிலை (NORMAL)' : 'Sufficient (NORMAL)'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 bg-[#D97706]" />
          {lang === 'ta' ? 'அதிகம் (HIGH)' : 'Above Range (HIGH)'}
        </span>
      </div>
    </div>
  );
}

interface SummaryBarChartProps {
  data: Array<{ label: string; count: number; colorClass: string }>;
  emptyLabel: string;
}

export function SummaryBarChart({ data, emptyLabel }: SummaryBarChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 0);

  if (maxCount === 0) {
    return (
      <div className="flex h-32 items-center justify-center border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-center text-sm text-[#4B5563]">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {data.map((item) => {
        const widthPct = maxCount > 0 ? Math.max(4, (item.count / maxCount) * 100) : 0;
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#1F2937] truncate pr-2">{item.label}</span>
              <span className="tabular-nums font-bold text-[#14532D] shrink-0">
                {item.count}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden bg-[#E5E7EB]">
              <div
                className={`h-full ${item.colorClass}`}
                style={{ width: `${item.count === 0 ? 0 : widthPct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
