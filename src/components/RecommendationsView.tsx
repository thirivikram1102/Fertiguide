import { useState } from 'react';
import { UI_TEXT, t } from '../data/translations';
import { runSoilAnalysis } from '../engine/soilAnalysis';
import { AnalysisHistoryRecord, AreaUnit, Language, NavSection } from '../types/zerra';
import { StatusBadge } from './StatusBadge';

interface RecommendationsViewProps {
  lang: Language;
  activeRecord: AnalysisHistoryRecord | null;
  onNavigate: (section: NavSection) => void;
  onOpenFullResult: (record: AnalysisHistoryRecord) => void;
}

export function RecommendationsView({
  lang,
  activeRecord,
  onNavigate,
  onOpenFullResult,
}: RecommendationsViewProps) {
  const [customArea, setCustomArea] = useState<string>(
    activeRecord ? String(activeRecord.result.input.landArea) : '1'
  );
  const [customAreaUnit, setCustomAreaUnit] = useState<AreaUnit>(
    activeRecord?.result.input.areaUnit ?? 'acre'
  );

  if (!activeRecord) {
    return (
      <div className="space-y-5">
        <div className="border-b border-[#E5E7EB] pb-4">
          <h1 className="text-2xl font-bold text-[#14532D]">
            {t(UI_TEXT.nav.recommendations, lang)}
          </h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            {lang === 'ta'
              ? 'பரிந்துரைகளைப் பெற முதலில் உங்கள் மண் NPK மதிப்புகளைப் பகுப்பாய்வு செய்யவும்.'
              : 'Analyze your soil NPK values first to receive crop-specific fertilizer recommendations and dosage estimates.'}
          </p>
        </div>

        <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-8 text-center">
          <h2 className="text-base font-bold text-[#14532D]">
            {lang === 'ta' ? 'செயலில் உள்ள பகுப்பாய்வு இல்லை' : 'No Active Soil Analysis Selected'}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#4B5563]">
            {lang === 'ta'
              ? 'உங்கள் மண் பரிசோதனை அறிக்கையில் உள்ள N, P, K மதிப்புகளை உள்ளிட்டு உடனடி உரப் பரிந்துரைகளைப் பெறுங்கள்.'
              : 'Enter the N, P, and K readings from your soil testing report to compute tailored fertilizer choices.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('analysis')}
            className="mt-4 rounded border border-[#166534] bg-[#166534] px-5 py-2 text-sm font-bold text-white hover:bg-[#14532D] cursor-pointer"
          >
            {t(UI_TEXT.dashboard.startAnalysisBtn, lang)}
          </button>
        </div>
      </div>
    );
  }

  const parsedArea = Number(customArea);
  const recalculatedResult = runSoilAnalysis({
    ...activeRecord.result.input,
    landArea: Number.isFinite(parsedArea) && parsedArea >= 0 ? parsedArea : 0,
    areaUnit: customAreaUnit,
  });

  const { evaluations, recommendations, dosagePlan, crop } = recalculatedResult;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D]">
            {t(UI_TEXT.nav.recommendations, lang)}
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] tabular-nums">
            <strong>{crop.name[lang]}</strong> · N: {evaluations.nitrogen.normalizedKgHa} / P:{' '}
            {evaluations.phosphorus.normalizedKgHa} / K: {evaluations.potassium.normalizedKgHa}{' '}
            kg/ha
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenFullResult(activeRecord)}
          className="rounded border border-[#D1D5DB] bg-white px-4 py-1.5 text-xs font-bold text-[#14532D] hover:bg-[#F9FAFB] cursor-pointer"
        >
          {lang === 'ta' ? 'முழு அறிக்கையைப் பார்க்க' : 'View Complete Report'}
        </button>
      </div>

      {/* NPK Status Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center justify-between border border-[#D1D5DB] bg-white p-3.5">
          <div>
            <div className="text-xs text-[#4B5563]">Nitrogen (N)</div>
            <div className="text-base font-bold text-[#1F2937] tabular-nums">
              {evaluations.nitrogen.normalizedKgHa} kg/ha
            </div>
          </div>
          <StatusBadge status={evaluations.nitrogen.status} lang={lang} compact />
        </div>

        <div className="flex items-center justify-between border border-[#D1D5DB] bg-white p-3.5">
          <div>
            <div className="text-xs text-[#4B5563]">Phosphorus (P)</div>
            <div className="text-base font-bold text-[#1F2937] tabular-nums">
              {evaluations.phosphorus.normalizedKgHa} kg/ha
            </div>
          </div>
          <StatusBadge status={evaluations.phosphorus.status} lang={lang} compact />
        </div>

        <div className="flex items-center justify-between border border-[#D1D5DB] bg-white p-3.5">
          <div>
            <div className="text-xs text-[#4B5563]">Potassium (K)</div>
            <div className="text-base font-bold text-[#1F2937] tabular-nums">
              {evaluations.potassium.normalizedKgHa} kg/ha
            </div>
          </div>
          <StatusBadge status={evaluations.potassium.status} lang={lang} compact />
        </div>
      </div>

      {/* Recommended Fertilizers Table */}
      <section className="space-y-2">
        <h2 className="text-base font-bold text-[#14532D]">
          {t(UI_TEXT.results.recommendationsTitle, lang)}
        </h2>
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'உரம்' : 'Fertilizer'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'சத்து அளவு' : 'Composition'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'பரிந்துரைக்கான காரணம்' : 'Reason for Recommendation'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'பயன்பாட்டு வழிகாட்டுதல்' : 'Application Guidance'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {recommendations.map((rec) => (
                <tr key={rec.fertilizer.id} className="align-top">
                  <td className="py-3 px-3">
                    <div className="font-bold text-[#14532D]">{rec.fertilizer.name[lang]}</div>
                    <div className="text-xs text-[#4B5563]">{rec.role[lang]}</div>
                  </td>
                  <td className="py-3 px-3 text-xs tabular-nums">
                    <div className="font-bold text-[#166534]">{rec.fertilizer.formula}</div>
                    <div className="text-[#4B5563]">{rec.fertilizer.nutrientsSupplied[lang]}</div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#374151] leading-relaxed">
                    {rec.reason[lang]}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#374151] space-y-1 leading-relaxed">
                    <div>{rec.applicationTiming[lang]}</div>
                    <div className="text-[#854D0E]">
                      <strong>{lang === 'ta' ? 'முன்னெச்சரிக்கை: ' : 'Precaution: '}</strong>
                      {rec.precautions[lang]}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Dosage Recalculator */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-3">
          <div>
            <h2 className="text-base font-bold text-[#14532D]">
              {t(UI_TEXT.results.dosageTitle, lang)}
            </h2>
            <p className="text-xs text-[#4B5563]">
              {lang === 'ta'
                ? 'நில அளவை மாற்றித் தேவையான உர அளவை உடனுக்குடன் கணக்கிடுங்கள்.'
                : 'Adjust land area to recalculate estimated fertilizer quantities.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              step="0.1"
              value={customArea}
              onChange={(e) => setCustomArea(e.target.value)}
              aria-label="Land Area"
              className="w-24 rounded border border-[#9CA3AF] px-2.5 py-1.5 text-sm font-bold text-[#14532D] focus:border-[#166534] focus:outline-none"
            />
            <select
              value={customAreaUnit}
              onChange={(e) => setCustomAreaUnit(e.target.value as AreaUnit)}
              aria-label="Land Area Unit"
              className="rounded border border-[#9CA3AF] bg-white px-2.5 py-1.5 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
            >
              {(['acre', 'hectare', 'cent'] as AreaUnit[]).map((u) => (
                <option key={u} value={u}>
                  {UI_TEXT.areaUnits[u][lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {dosagePlan.isValidatedDosage && dosagePlan.items.length > 0 ? (
          <div className="overflow-x-auto border border-[#E5E7EB]">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                  <th className="py-2 px-3 font-bold">
                    {lang === 'ta' ? 'உரம்' : 'Fertilizer'}
                  </th>
                  <th className="py-2 px-3 text-right font-bold">
                    {lang === 'ta' ? 'எக்டருக்கு' : 'Per Hectare'}
                  </th>
                  <th className="py-2 px-3 text-right font-bold">
                    {lang === 'ta' ? 'மொத்த அளவு' : 'Total Needed'}
                  </th>
                  <th className="py-2 px-3 font-bold">
                    {lang === 'ta' ? 'இடும் முறை' : 'Method & Timing'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {dosagePlan.items.map((item) => (
                  <tr key={item.fertilizerId}>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-[#14532D]">{item.fertilizerName[lang]}</div>
                      <div className="text-xs text-[#4B5563] tabular-nums">{item.formula}</div>
                    </td>
                    <td className="py-2.5 px-3 text-right text-xs tabular-nums">
                      {item.quantityKgPerHa} kg/ha
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-[#166534] tabular-nums">
                      {item.quantityKgTotal} kg
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#374151]">
                      <div>{item.applicationMethod[lang]}</div>
                      <div className="text-[#4B5563]">{item.applicationTiming[lang]}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="border border-[#FCD34D] bg-[#FEFCE8] p-3 text-sm font-bold text-[#854D0E]">
            {t(UI_TEXT.results.officerConfirmMessage, lang)}
          </div>
        )}
      </section>
    </div>
  );
}
