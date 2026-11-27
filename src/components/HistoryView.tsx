import { useState } from 'react';
import { UI_TEXT, t } from '../data/translations';
import { AnalysisHistoryRecord, Language, NavSection } from '../types/zerra';
import { downloadSoilAnalysisReport } from '../utils/reportGenerator';
import { StatusBadge } from './StatusBadge';

interface HistoryViewProps {
  lang: Language;
  history: AnalysisHistoryRecord[];
  onOpenRecord: (record: AnalysisHistoryRecord) => void;
  onDeleteRecord: (recordId: string) => void;
  onClearHistory: () => void;
  onNavigate: (section: NavSection) => void;
}

export function HistoryView({
  lang,
  history,
  onOpenRecord,
  onDeleteRecord,
  onClearHistory,
  onNavigate,
}: HistoryViewProps) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#14532D]">
            {t(UI_TEXT.history.title, lang)}
          </h1>
          <p className="mt-1 text-sm text-[#4B5563]">{t(UI_TEXT.history.subtitle, lang)}</p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="rounded border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-1.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
          >
            {t(UI_TEXT.history.clearAll, lang)}
          </button>
        )}
      </div>

      {confirmClearOpen && (
        <div
          role="alertdialog"
          aria-labelledby="clear-history-title"
          className="border border-[#FCA5A5] bg-[#FEF2F2] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div>
            <h2 id="clear-history-title" className="text-sm font-bold text-[#991B1B]">
              {t(UI_TEXT.history.confirmClearTitle, lang)}
            </h2>
            <p className="mt-0.5 text-xs text-[#7F1D1D]">
              {t(UI_TEXT.history.confirmClearDesc, lang)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmClearOpen(false)}
              className="rounded border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-bold text-[#374151] cursor-pointer"
            >
              {t(UI_TEXT.history.cancelBtn, lang)}
            </button>
            <button
              type="button"
              onClick={() => {
                onClearHistory();
                setConfirmClearOpen(false);
              }}
              className="rounded border border-[#DC2626] bg-[#DC2626] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              {t(UI_TEXT.history.confirmDeleteBtn, lang)}
            </button>
          </div>
        </div>
      )}

      {history.length === 0 ? (
        <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-8 text-center">
          <h2 className="text-base font-bold text-[#14532D]">
            {lang === 'ta' ? 'பகுப்பாய்வு வரலாறு காலியாக உள்ளது' : 'No Analysis Records Saved Yet'}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#4B5563]">
            {t(UI_TEXT.dashboard.emptyHistoryPrompt, lang)}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('analysis')}
            className="mt-4 rounded border border-[#166534] bg-[#166534] px-5 py-2 text-sm font-bold text-white hover:bg-[#14532D] cursor-pointer"
          >
            {t(UI_TEXT.dashboard.startAnalysisBtn, lang)}
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-3 font-bold">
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
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'பரிந்துரைக்கப்பட்ட உரங்கள்' : 'Recommended Fertilizers'}
                </th>
                <th className="py-2.5 px-3 text-right font-bold">
                  {lang === 'ta' ? 'செயல்கள்' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {history.map((record) => {
                const { result } = record;
                const ev = result.evaluations;
                const recNames = result.recommendations
                  .map((r) => r.fertilizer.shortCode)
                  .join(', ');

                return (
                  <tr key={record.id} className="hover:bg-[#F9FAFB] align-top">
                    <td className="py-3 px-3 text-xs text-[#374151] whitespace-nowrap tabular-nums">
                      <div>
                        {new Date(record.analyzedAt).toLocaleDateString(
                          lang === 'ta' ? 'ta-IN' : 'en-IN',
                          { dateStyle: 'medium' }
                        )}
                      </div>
                      {result.input.labReference && (
                        <div className="text-[#4B5563]">Ref: {result.input.labReference}</div>
                      )}
                    </td>
                    <td className="py-3 px-3 font-bold text-[#14532D]">
                      {result.crop.name[lang]}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#1F2937] whitespace-nowrap tabular-nums">
                      {ev.nitrogen.normalizedKgHa} / {ev.phosphorus.normalizedKgHa} /{' '}
                      {ev.potassium.normalizedKgHa}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap items-center gap-1">
                        <StatusBadge status={ev.nitrogen.status} lang={lang} compact />
                        <StatusBadge status={ev.phosphorus.status} lang={lang} compact />
                        <StatusBadge status={ev.potassium.status} lang={lang} compact />
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#374151]">{recNames}</td>
                    <td className="py-3 px-3 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => onOpenRecord(record)}
                        className="text-xs font-bold text-[#166534] underline hover:text-[#14532D] cursor-pointer"
                      >
                        {t(UI_TEXT.history.openRecord, lang)}
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSoilAnalysisReport(record, lang)}
                        className="text-xs font-bold text-[#1F2937] underline hover:text-[#14532D] cursor-pointer"
                      >
                        {lang === 'ta' ? 'பதிவிறக்கு' : 'Download'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(record.id)}
                        className="text-xs font-bold text-[#B91C1C] underline hover:text-[#991B1B] cursor-pointer"
                      >
                        {t(UI_TEXT.history.deleteRecord, lang)}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
