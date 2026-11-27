import { CROP_PROFILES } from '../data/crops';
import { UI_TEXT, t } from '../data/translations';
import { AnalysisHistoryRecord, Language, NavSection } from '../types/zerra';
import { SummaryBarChart } from './NpkChart';
import { StatusBadge } from './StatusBadge';

interface DashboardViewProps {
  lang: Language;
  history: AnalysisHistoryRecord[];
  onNavigate: (section: NavSection) => void;
  onOpenRecord: (record: AnalysisHistoryRecord) => void;
  onStartDemoSample: () => void;
}

export function DashboardView({
  lang,
  history,
  onNavigate,
  onOpenRecord,
  onStartDemoSample,
}: DashboardViewProps) {
  const totalAnalyses = history.length;

  let lowNCount = 0;
  let lowPCount = 0;
  let lowKCount = 0;
  const fertilizerFrequency: Record<string, number> = {};

  for (const item of history) {
    const { nitrogen, phosphorus, potassium } = item.result.evaluations;
    if (nitrogen.status === 'LOW') lowNCount++;
    if (phosphorus.status === 'LOW') lowPCount++;
    if (potassium.status === 'LOW') lowKCount++;

    for (const rec of item.result.recommendations) {
      const key = rec.fertilizer.shortCode;
      fertilizerFrequency[key] = (fertilizerFrequency[key] || 0) + 1;
    }
  }

  const totalDeficiencies = lowNCount + lowPCount + lowKCount;
  const latestRecord = history[0];
  const validatedCropsCount = CROP_PROFILES.filter((c) => c.validationStatus === 'validated').length;

  const deficiencyChartData = [
    {
      label: lang === 'ta' ? 'தழைச்சத்து (N) குறைவு' : 'Nitrogen (N) Deficient',
      count: lowNCount,
      colorClass: 'bg-[#DC2626]',
    },
    {
      label: lang === 'ta' ? 'மணிச்சத்து (P) குறைவு' : 'Phosphorus (P) Deficient',
      count: lowPCount,
      colorClass: 'bg-[#D97706]',
    },
    {
      label: lang === 'ta' ? 'சாம்பல்சத்து (K) குறைவு' : 'Potassium (K) Deficient',
      count: lowKCount,
      colorClass: 'bg-[#CA8A04]',
    },
  ];

  const fertilizerChartData = Object.entries(fertilizerFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, count]) => ({
      label: name,
      count,
      colorClass: 'bg-[#166534]',
    }));

  return (
    <div className="space-y-6">
      {/* Simple Welcome Section */}
      <section className="border-b border-[#E5E7EB] pb-5">
        <h1 className="text-2xl font-bold text-[#14532D]">
          {t(UI_TEXT.dashboard.welcomeTitle, lang)}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#374151]">
          {t(UI_TEXT.dashboard.welcomeSubtitle, lang)}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('analysis')}
            className="rounded border border-[#166534] bg-[#166534] px-4 py-2 text-sm font-semibold text-white hover:bg-[#14532D] cursor-pointer"
          >
            {t(UI_TEXT.dashboard.startAnalysisBtn, lang)}
          </button>
          <button
            type="button"
            onClick={onStartDemoSample}
            className="rounded border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-semibold text-[#14532D] hover:bg-[#F9FAFB] cursor-pointer"
          >
            {t(UI_TEXT.dashboard.loadDemoBtn, lang)}
          </button>
        </div>
      </section>

      {/* Soil Analysis Summary Table */}
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-[#14532D]">
          {lang === 'ta' ? 'மண் பகுப்பாய்வு சுருக்கம்' : 'Soil Analysis Summary'}
        </h2>
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-4 font-semibold border-r border-[#E5E7EB]">
                  {t(UI_TEXT.dashboard.totalAnalyses, lang)}
                </th>
                <th className="py-2.5 px-4 font-semibold border-r border-[#E5E7EB]">
                  {t(UI_TEXT.dashboard.deficienciesIdentified, lang)}
                </th>
                <th className="py-2.5 px-4 font-semibold border-r border-[#E5E7EB]">
                  {t(UI_TEXT.dashboard.recentCrop, lang)}
                </th>
                <th className="py-2.5 px-4 font-semibold">
                  {t(UI_TEXT.dashboard.validatedCrops, lang)}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="py-3 px-4 font-semibold text-lg text-[#14532D] border-r border-[#E5E7EB] tabular-nums">
                  {totalAnalyses}
                </td>
                <td className="py-3 px-4 font-semibold text-lg text-[#14532D] border-r border-[#E5E7EB] tabular-nums">
                  {totalDeficiencies}
                </td>
                <td className="py-3 px-4 font-semibold text-sm text-[#1F2937] border-r border-[#E5E7EB]">
                  {latestRecord
                    ? latestRecord.result.crop.name[lang]
                    : t(UI_TEXT.dashboard.noneYet, lang)}
                </td>
                <td className="py-3 px-4 font-semibold text-lg text-[#166534] tabular-nums">
                  {validatedCropsCount}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Latest NPK Status */}
      {latestRecord && (
        <section className="border border-[#D1D5DB] bg-[#F9FAFB] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#14532D]">
              {lang === 'ta' ? 'சமீபத்திய NPK நிலை' : 'Latest Soil NPK Status'} —{' '}
              {latestRecord.result.crop.name[lang]}
            </h2>
            <button
              type="button"
              onClick={() => onOpenRecord(latestRecord)}
              className="text-xs font-semibold text-[#166534] underline hover:text-[#14532D] cursor-pointer"
            >
              {lang === 'ta' ? 'முழு அறிக்கையைப் பார்க்க' : 'Open Full Report'}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border border-[#D1D5DB] bg-white p-3 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#4B5563]">Nitrogen (N)</div>
                <div className="text-sm font-semibold text-[#1F2937] tabular-nums">
                  {latestRecord.result.evaluations.nitrogen.normalizedKgHa} kg/ha
                </div>
              </div>
              <StatusBadge
                status={latestRecord.result.evaluations.nitrogen.status}
                lang={lang}
                compact
              />
            </div>
            <div className="border border-[#D1D5DB] bg-white p-3 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#4B5563]">Phosphorus (P)</div>
                <div className="text-sm font-semibold text-[#1F2937] tabular-nums">
                  {latestRecord.result.evaluations.phosphorus.normalizedKgHa} kg/ha
                </div>
              </div>
              <StatusBadge
                status={latestRecord.result.evaluations.phosphorus.status}
                lang={lang}
                compact
              />
            </div>
            <div className="border border-[#D1D5DB] bg-white p-3 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#4B5563]">Potassium (K)</div>
                <div className="text-sm font-semibold text-[#1F2937] tabular-nums">
                  {latestRecord.result.evaluations.potassium.normalizedKgHa} kg/ha
                </div>
              </div>
              <StatusBadge
                status={latestRecord.result.evaluations.potassium.status}
                lang={lang}
                compact
              />
            </div>
          </div>
        </section>
      )}

      {/* Deficiency & Fertilizer Charts */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-[#D1D5DB] bg-white p-5">
          <h2 className="mb-3 text-base font-semibold text-[#14532D]">
            {t(UI_TEXT.dashboard.deficiencySummaryTitle, lang)}
          </h2>
          <SummaryBarChart
            data={deficiencyChartData}
            emptyLabel={t(UI_TEXT.dashboard.emptyHistoryPrompt, lang)}
          />
        </div>

        <div className="border border-[#D1D5DB] bg-white p-5">
          <h2 className="mb-3 text-base font-semibold text-[#14532D]">
            {t(UI_TEXT.dashboard.fertilizerSummaryTitle, lang)}
          </h2>
          <SummaryBarChart
            data={fertilizerChartData}
            emptyLabel={t(UI_TEXT.dashboard.emptyHistoryPrompt, lang)}
          />
        </div>
      </section>

      {/* Recent Analysis Records Table */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#14532D]">
            {t(UI_TEXT.dashboard.recentAnalysesTitle, lang)}
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-semibold text-[#166534] underline hover:text-[#14532D] cursor-pointer"
            >
              {t(UI_TEXT.dashboard.viewAllHistory, lang)}
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-6 text-center text-sm text-[#4B5563]">
            <p>{t(UI_TEXT.dashboard.emptyHistoryPrompt, lang)}</p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#D1D5DB]">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                  <th className="py-2.5 px-3 font-semibold">
                    {lang === 'ta' ? 'தேதி' : 'Date'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'ta' ? 'பயிர்' : 'Crop'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'ta' ? 'NPK (kg/ha)' : 'NPK (kg/ha)'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'ta' ? 'நிலை (N · P · K)' : 'Status (N · P · K)'}
                  </th>
                  <th className="py-2.5 px-3 text-right font-bold">
                    {lang === 'ta' ? 'செயல்' : 'Action'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {history.slice(0, 5).map((rec) => {
                  const ev = rec.result.evaluations;
                  return (
                    <tr key={rec.id} className="hover:bg-[#F9FAFB]">
                      <td className="py-2.5 px-3 text-xs text-[#374151] whitespace-nowrap tabular-nums">
                        {new Date(rec.analyzedAt).toLocaleDateString(
                          lang === 'ta' ? 'ta-IN' : 'en-IN',
                          { dateStyle: 'medium' }
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#14532D]">
                        {rec.result.crop.name[lang]}
                      </td>
                      <td className="py-2.5 px-3 text-xs text-[#1F2937] whitespace-nowrap tabular-nums">
                        {ev.nitrogen.normalizedKgHa} / {ev.phosphorus.normalizedKgHa} /{' '}
                        {ev.potassium.normalizedKgHa}
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={ev.nitrogen.status} lang={lang} compact />
                          <StatusBadge status={ev.phosphorus.status} lang={lang} compact />
                          <StatusBadge status={ev.potassium.status} lang={lang} compact />
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenRecord(rec)}
                          className="text-xs font-bold text-[#166534] underline hover:text-[#14532D] whitespace-nowrap cursor-pointer"
                        >
                          {t(UI_TEXT.history.openRecord, lang)}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Core Features Concise Directory */}
      <section className="border-t border-[#E5E7EB] pt-5">
        <h2 className="text-base font-bold text-[#14532D] mb-2">
          {lang === 'ta' ? 'FERTIGUIDE முக்கிய வசதிகள்' : 'FERTIGUIDE Key Features'}
        </h2>
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-sm text-[#374151] list-disc pl-5">
          <li>{lang === 'ta' ? 'மண் NPK பகுப்பாய்வு' : 'Soil NPK Analysis'}</li>
          <li>
            {lang === 'ta'
              ? 'பயிர் சார்ந்த சத்துக் குறைபாடு கண்டறிதல்'
              : 'Crop-Specific Nutrient Deficiency Detection'}
          </li>
          <li>{lang === 'ta' ? 'சிறந்த உரப் பரிந்துரை' : 'Smart Fertilizer Recommendation'}</li>
          <li>{lang === 'ta' ? 'உரங்கள் ஒப்பீடு' : 'Fertilizer Comparison'}</li>
          <li>{lang === 'ta' ? 'உரமிடும் வழிகாட்டுதல்' : 'Fertilizer Application Guidance'}</li>
          <li>{lang === 'ta' ? 'மண் பகுப்பாய்வு வரலாறு' : 'Soil Analysis History'}</li>
          <li>
            {lang === 'ta'
              ? 'பதிவிறக்கக்கூடிய பகுப்பாய்வு அறிக்கைகள்'
              : 'Downloadable Analysis Reports'}
          </li>
        </ul>
      </section>
    </div>
  );
}
