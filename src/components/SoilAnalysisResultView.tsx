import { useRef, useState } from 'react';
import { UI_TEXT, t } from '../data/translations';
import { resetToReferenceMLModel, retrainWithCustomCsv } from '../engine/mlModel';
import { AnalysisHistoryRecord, Language, MLModelMetrics } from '../types/zerra';
import { downloadSoilAnalysisReport } from '../utils/reportGenerator';
import { NpkComparisonChart } from './NpkChart';
import { StatusBadge } from './StatusBadge';

interface SoilAnalysisResultViewProps {
  record: AnalysisHistoryRecord;
  lang: Language;
  onAnalyzeAnother: () => void;
  onBackToDashboard: () => void;
  onRerunMLPrediction: (recordId: string) => void;
}

export function SoilAnalysisResultView({
  record,
  lang,
  onAnalyzeAnother,
  onBackToDashboard,
  onRerunMLPrediction,
}: SoilAnalysisResultViewProps) {
  const { result, mlPrediction } = record;
  const { nitrogen, phosphorus, potassium } = result.evaluations;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [mlUploadMsg, setMlUploadMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [customMetrics, setCustomMetrics] = useState<MLModelMetrics | null>(null);

  const activeMetrics = customMetrics ?? mlPrediction?.metrics;

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = retrainWithCustomCsv(text, file.name);
    setMlUploadMsg({ ok: res.success, text: res.message });
    if (res.success && res.metrics) {
      setCustomMetrics(res.metrics);
      onRerunMLPrediction(record.id);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleResetML = () => {
    const metrics = resetToReferenceMLModel();
    setCustomMetrics(metrics);
    setMlUploadMsg({
      ok: true,
      text:
        lang === 'ta'
          ? 'அடிப்படை TNAU/ICAR செயல்முறை தரவுத் தொகுப்பிற்கு மீட்டமைக்கப்பட்டது.'
          : 'Reset to curated TNAU/ICAR demonstration reference dataset.',
    });
    onRerunMLPrediction(record.id);
  };

  const formattedDate = new Date(result.analyzedAt).toLocaleString(
    lang === 'ta' ? 'ta-IN' : 'en-IN',
    { dateStyle: 'medium', timeStyle: 'short' }
  );

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="text-sm font-bold text-[#166534] underline hover:text-[#14532D] cursor-pointer"
        >
          ← {lang === 'ta' ? 'முகப்பிற்குத் திரும்பு' : 'Back to Dashboard'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1F2937] hover:bg-[#F9FAFB] cursor-pointer"
          >
            {t(UI_TEXT.results.printReport, lang)}
          </button>

          <button
            type="button"
            onClick={() => downloadSoilAnalysisReport(record, lang)}
            className="rounded border border-[#166534] bg-[#F0FDF4] px-3.5 py-1.5 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7] cursor-pointer"
          >
            {t(UI_TEXT.results.downloadReport, lang)}
          </button>

          <button
            type="button"
            onClick={onAnalyzeAnother}
            className="rounded border border-[#166534] bg-[#166534] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#14532D] cursor-pointer"
          >
            {t(UI_TEXT.results.analyzeAnother, lang)}
          </button>
        </div>
      </div>

      {/* Report Header */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="text-xs font-bold text-[#4B5563]">
              FERTIGUIDE · {t(UI_TEXT.results.title, lang)}
            </div>
            <h1 className="mt-1 text-2xl font-bold text-[#14532D]">
              {result.crop.name[lang]}
            </h1>
            <div className="mt-1 text-xs text-[#4B5563]">
              {result.crop.category[lang]} · {UI_TEXT.soilTypes[result.input.soilType][lang]} ·{' '}
              {UI_TEXT.pMethods[result.input.phosphorusMethod][lang]}
            </div>
          </div>

          <div className="text-left sm:text-right text-xs text-[#4B5563] space-y-0.5 tabular-nums">
            <div>
              <strong>{lang === 'ta' ? 'பகுப்பாய்வு தேதி:' : 'Analyzed:'}</strong> {formattedDate}
            </div>
            <div>
              <strong>{lang === 'ta' ? 'நில அளவு:' : 'Land Area:'}</strong>{' '}
              {result.dosagePlan.displayAreaText}
            </div>
            {result.input.labReference && (
              <div>
                <strong>{lang === 'ta' ? 'ஆய்வக எண்:' : 'Lab Ref:'}</strong>{' '}
                {result.input.labReference}
              </div>
            )}
          </div>
        </div>

        <div
          className={`border p-3 text-xs ${
            result.isProvisionalAnalysis
              ? 'border-[#FCD34D] bg-[#FEFCE8] text-[#854D0E]'
              : 'border-[#86EFAC] bg-[#F0FDF4] text-[#14532D]'
          }`}
        >
          <div className="font-bold">
            {result.isProvisionalAnalysis
              ? t(UI_TEXT.results.provisionalBanner, lang)
              : t(UI_TEXT.results.validatedBanner, lang)}
          </div>
          <div className="mt-0.5">{result.referenceCitation[lang]}</div>
          <div className="mt-0.5">{result.unitConversionNote[lang]}</div>
        </div>
      </section>

      {/* Soil NPK Status Table */}
      <section className="space-y-2 print-break-inside-avoid">
        <h2 className="text-base font-bold text-[#14532D]">
          {lang === 'ta' ? 'NPK ஊட்டச்சத்து பகுப்பாய்வு அட்டவணை' : 'Soil NPK Evaluation Table'}
        </h2>
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'ஊட்டச்சத்து' : 'Nutrient'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'உள்ளீடு' : 'Lab Input'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'அளவு (kg/ha)' : 'Normalized (kg/ha)'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'சாதாரண வரம்பு' : 'Normal Range'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'நிலை' : 'Status'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'விளக்கம்' : 'Interpretation'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {[
                { label: lang === 'ta' ? 'தழைச்சத்து (N)' : 'Nitrogen (N)', ev: nitrogen },
                { label: lang === 'ta' ? 'மணிச்சத்து (P)' : 'Phosphorus (P)', ev: phosphorus },
                { label: lang === 'ta' ? 'சாம்பல்சத்து (K)' : 'Potassium (K)', ev: potassium },
              ].map(({ label, ev }) => (
                <tr key={ev.nutrient}>
                  <td className="py-3 px-3 font-bold text-[#14532D] whitespace-nowrap">{label}</td>
                  <td className="py-3 px-3 text-xs tabular-nums whitespace-nowrap">
                    {ev.rawValue} {result.input.unit}
                  </td>
                  <td className="py-3 px-3 font-bold tabular-nums whitespace-nowrap">
                    {ev.normalizedKgHa} kg/ha
                  </td>
                  <td className="py-3 px-3 text-xs text-[#4B5563] tabular-nums whitespace-nowrap">
                    {ev.thresholdUsed.lowMax}–{ev.thresholdUsed.highMin} kg/ha
                  </td>
                  <td className="py-3 px-3">
                    <StatusBadge status={ev.status} lang={lang} compact />
                  </td>
                  <td className="py-3 px-3 text-xs text-[#374151] leading-relaxed">
                    {ev.explanation[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Comparison Chart & Deficiency Summary */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 print-break-inside-avoid">
        <div className="lg:col-span-7 border border-[#D1D5DB] bg-white p-5">
          <h2 className="mb-3 text-base font-bold text-[#14532D]">
            {t(UI_TEXT.results.npkComparisonTitle, lang)}
          </h2>
          <NpkComparisonChart
            nitrogen={nitrogen}
            phosphorus={phosphorus}
            potassium={potassium}
            lang={lang}
          />
        </div>

        <div className="lg:col-span-5 border border-[#D1D5DB] bg-white p-5 space-y-3">
          <h2 className="text-base font-bold text-[#14532D]">
            {t(UI_TEXT.results.deficienciesTitle, lang)}
          </h2>
          <p className="text-sm leading-relaxed text-[#374151]">{result.summary[lang]}</p>

          {result.identifiedDeficiencies.length === 0 ? (
            <div className="border border-[#86EFAC] bg-[#F0FDF4] p-3 text-xs font-bold text-[#166534]">
              {t(UI_TEXT.results.noDeficiencies, lang)}
            </div>
          ) : (
            <div className="text-xs font-bold text-[#B91C1C]">
              {lang === 'ta' ? 'குறைபாடுகள்: ' : 'Deficient Nutrients: '}
              {result.identifiedDeficiencies.join(', ')}
            </div>
          )}

          {result.skippedNutrientNotes.length > 0 && (
            <div className="border-t border-[#E5E7EB] pt-3 space-y-1.5">
              <div className="text-xs font-bold text-[#14532D]">
                {lang === 'ta' ? 'தேவையற்ற உரத் தவிர்ப்பு' : 'Nutrient Restraint Notes'}
              </div>
              <ul className="space-y-1 text-xs text-[#4B5563] list-disc pl-4">
                {result.skippedNutrientNotes.map((note, idx) => (
                  <li key={idx}>{note[lang]}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Recommended Fertilizers Table */}
      <section className="space-y-2 print-break-inside-avoid">
        <h2 className="text-base font-bold text-[#14532D]">
          {t(UI_TEXT.results.recommendationsTitle, lang)}
        </h2>
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'உரம் & சத்து அளவு' : 'Fertilizer & Composition'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'பங்கு' : 'Role'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'பரிந்துரைக்கான காரணம்' : 'Reason for Recommendation'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'இடும் முறை & முன்னெச்சரிக்கை' : 'Application Guidance & Precautions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {result.recommendations.map((rec) => (
                <tr key={rec.fertilizer.id} className="align-top">
                  <td className="py-3 px-3">
                    <div className="font-bold text-[#14532D]">{rec.fertilizer.name[lang]}</div>
                    <div className="text-xs font-bold text-[#166534] tabular-nums">
                      {rec.fertilizer.formula}
                    </div>
                    <div className="mt-1 text-xs text-[#4B5563]">
                      {rec.fertilizer.nutrientsSupplied[lang]}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs font-bold text-[#374151]">
                    {rec.role[lang]}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#374151] leading-relaxed">
                    {rec.reason[lang]}
                  </td>
                  <td className="py-3 px-3 text-xs text-[#374151] space-y-1.5 leading-relaxed">
                    <div>
                      <strong>{lang === 'ta' ? 'நேரம்: ' : 'Timing: '}</strong>
                      {rec.applicationTiming[lang]}
                    </div>
                    <div className="text-[#854D0E]">
                      <strong>{lang === 'ta' ? 'எச்சரிக்கை: ' : 'Precaution: '}</strong>
                      {rec.precautions[lang]}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Validated Fertilizer Dosage Table */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-3 print-break-inside-avoid">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#14532D]">
            {t(UI_TEXT.results.dosageTitle, lang)}
          </h2>
          <span className="text-xs text-[#4B5563] tabular-nums">
            {lang === 'ta' ? 'நில அளவு:' : 'Area:'} {result.dosagePlan.displayAreaText}
          </span>
        </div>

        {result.dosagePlan.isValidatedDosage && result.dosagePlan.items.length > 0 ? (
          <>
            {result.dosagePlan.adjustedTargetNutrientKgHa && (
              <div className="text-xs text-[#374151] tabular-nums">
                {lang === 'ta'
                  ? 'மண் பரிசோதனை சரிசெய்யப்பட்ட இலக்கு (kg/ha):'
                  : 'Soil-test adjusted target (kg/ha):'}{' '}
                <strong>
                  N: {result.dosagePlan.adjustedTargetNutrientKgHa.n} · P₂O₅:{' '}
                  {result.dosagePlan.adjustedTargetNutrientKgHa.p2o5} · K₂O:{' '}
                  {result.dosagePlan.adjustedTargetNutrientKgHa.k2o}
                </strong>
              </div>
            )}

            <div className="overflow-x-auto border border-[#E5E7EB]">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                    <th className="py-2 px-3 font-bold">
                      {lang === 'ta' ? 'உரம்' : 'Fertilizer'}
                    </th>
                    <th className="py-2 px-3 text-right font-bold">
                      {lang === 'ta' ? 'எக்டருக்கு (kg/ha)' : 'Rate (kg/ha)'}
                    </th>
                    <th className="py-2 px-3 text-right font-bold">
                      {lang === 'ta' ? 'மொத்த அளவு (kg)' : 'Estimated Quantity'}
                    </th>
                    <th className="py-2 px-3 font-bold">
                      {lang === 'ta' ? 'பயன்படுத்தும் முறை' : 'Application Method'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {result.dosagePlan.items.map((item) => (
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

            <p className="text-xs text-[#4B5563]">
              {result.dosagePlan.confirmationNotice[lang]}
            </p>
          </>
        ) : (
          <div className="border border-[#FCD34D] bg-[#FEFCE8] p-3 text-sm font-bold text-[#854D0E]">
            {t(UI_TEXT.results.officerConfirmMessage, lang)}
          </div>
        )}
      </section>

      {/* Crop & Application Precautions */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-2 print-break-inside-avoid">
        <h2 className="text-base font-bold text-[#14532D]">
          {t(UI_TEXT.results.precautionsTitle, lang)}
        </h2>
        <ul className="space-y-1.5 text-sm text-[#374151] list-disc pl-5">
          {result.dosagePlan.safetyPrecautions.map((p, idx) => (
            <li key={idx}>{p[lang]}</li>
          ))}
        </ul>
      </section>

      {/* Machine Learning Module (Separate from Rule-Based Analysis) */}
      {mlPrediction && activeMetrics && (
        <section className="border border-[#D1D5DB] bg-[#F9FAFB] p-5 space-y-4 print-break-inside-avoid">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#14532D]">
                {t(UI_TEXT.results.mlSectionTitle, lang)}
              </h2>
              <p className="text-xs text-[#4B5563]">
                {activeMetrics.algorithmName} · {activeMetrics.datasetDescription[lang]}
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={handleCsvUpload}
                className="hidden"
                aria-label="Upload training CSV"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-bold text-[#14532D] hover:bg-[#F0FDF4] cursor-pointer"
              >
                {lang === 'ta' ? 'CSV தரவு பதிவேற்று' : 'Train on Custom CSV'}
              </button>
              {!activeMetrics.isDemonstrationDataset && (
                <button
                  type="button"
                  onClick={handleResetML}
                  className="rounded border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-bold text-[#374151] cursor-pointer"
                >
                  {lang === 'ta' ? 'மீட்டமை' : 'Reset Dataset'}
                </button>
              )}
            </div>
          </div>

          {mlUploadMsg && (
            <div
              className={`border px-3 py-2 text-xs font-bold ${
                mlUploadMsg.ok
                  ? 'border-[#86EFAC] bg-[#F0FDF4] text-[#166534]'
                  : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C]'
              }`}
            >
              {mlUploadMsg.text}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-[#D1D5DB] bg-white p-4 space-y-2">
              <div className="text-xs font-bold text-[#4B5563]">
                {lang === 'ta' ? 'மாடல் கணித்த உர வகை' : 'Predicted Fertilizer Regime'}
              </div>
              <div className="text-base font-bold text-[#14532D]">
                {mlPrediction.predictedRegime}
              </div>
              <p className="text-xs leading-relaxed text-[#374151]">
                {mlPrediction.explanation[lang]}
              </p>
            </div>

            <div className="border border-[#D1D5DB] bg-white p-4 space-y-2 text-xs">
              <div className="font-bold text-[#4B5563]">
                {lang === 'ta'
                  ? 'மதிப்பீட்டு அளவுகள் (20% சோதனைப் பிரிவு)'
                  : 'Computed Dataset Evaluation Metrics'}
              </div>
              <div className="grid grid-cols-2 gap-2 tabular-nums">
                <div>
                  {lang === 'ta' ? 'மொத்த தரவுகள்:' : 'Dataset Rows:'}{' '}
                  <strong>{activeMetrics.totalSamples}</strong>
                </div>
                <div>
                  {lang === 'ta' ? 'பயிற்சி / சோதனை:' : 'Train / Holdout:'}{' '}
                  <strong>
                    {activeMetrics.trainSamples} / {activeMetrics.testSamples}
                  </strong>
                </div>
                <div>
                  {lang === 'ta' ? 'முடிவு மரங்கள்:' : 'Decision Trees:'}{' '}
                  <strong>{activeMetrics.numTrees}</strong>
                </div>
                <div>
                  {lang === 'ta' ? 'சோதனைத் துல்லியம்:' : 'Holdout Accuracy:'}{' '}
                  <strong className="text-[#166534]">
                    {activeMetrics.holdoutAccuracy !== null
                      ? `${activeMetrics.holdoutAccuracy}%`
                      : 'N/A'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
