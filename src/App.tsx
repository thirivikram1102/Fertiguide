/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Languages, Menu, X } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { DashboardView } from './components/DashboardView';
import { FertiGuideLogo } from './components/FertiGuideLogo';
import { FertilizerLibraryView } from './components/FertilizerLibraryView';
import { HistoryView } from './components/HistoryView';
import { RecommendationsView } from './components/RecommendationsView';
import { SoilAnalysisFormView } from './components/SoilAnalysisFormView';
import { SoilAnalysisResultView } from './components/SoilAnalysisResultView';
import { UI_TEXT, t } from './data/translations';
import { getActiveMLModel } from './engine/mlModel';
import { runSoilAnalysis } from './engine/soilAnalysis';
import {
  AnalysisHistoryRecord,
  Language,
  NavSection,
  SoilAnalysisInput,
} from './types/zerra';
import { loadHistory, loadLanguage, saveHistory, saveLanguage } from './utils/storage';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [history, setHistory] = useState<AnalysisHistoryRecord[]>(() => loadHistory());
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [viewingResult, setViewingResult] = useState<boolean>(false);
  const [prefillInput, setPrefillInput] = useState<SoilAnalysisInput | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const activeRecord =
    history.find((h) => h.id === selectedRecordId) ?? history[0] ?? null;

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    setViewingResult(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const handleAnalyzeSoil = (input: SoilAnalysisInput) => {
    const result = runSoilAnalysis(input);
    const mlPrediction = getActiveMLModel().predict(
      result.crop.id,
      result.evaluations.nitrogen.normalizedKgHa,
      result.evaluations.phosphorus.normalizedKgHa,
      result.evaluations.potassium.normalizedKgHa
    );

    const newRecord: AnalysisHistoryRecord = {
      id: result.id,
      analyzedAt: result.analyzedAt,
      result,
      mlPrediction,
    };

    setHistory((prev) => [newRecord, ...prev]);
    setSelectedRecordId(newRecord.id);
    setActiveSection('analysis');
    setViewingResult(true);
    setPrefillInput(input);
    window.scrollTo({ top: 0 });
  };

  const handleOpenRecord = (record: AnalysisHistoryRecord) => {
    setSelectedRecordId(record.id);
    setActiveSection('analysis');
    setViewingResult(true);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const handleDeleteRecord = (recordId: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== recordId);
      if (selectedRecordId === recordId) {
        setSelectedRecordId(updated[0]?.id ?? null);
        if (updated.length === 0) {
          setViewingResult(false);
        }
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    setSelectedRecordId(null);
    setViewingResult(false);
  };

  const handleRerunMLPrediction = (recordId: string) => {
    setHistory((prev) =>
      prev.map((rec) => {
        if (rec.id !== recordId) return rec;
        const ev = rec.result.evaluations;
        const mlPrediction = getActiveMLModel().predict(
          rec.result.crop.id,
          ev.nitrogen.normalizedKgHa,
          ev.phosphorus.normalizedKgHa,
          ev.potassium.normalizedKgHa
        );
        return { ...rec, mlPrediction };
      })
    );
  };

  const handleStartDemoSample = () => {
    setPrefillInput({
      nitrogen: 195,
      phosphorus: 16,
      potassium: 92,
      unit: 'kg/ha',
      phosphorusMethod: 'olsen',
      soilType: 'alluvial',
      cropId: 'paddy',
      landArea: 2.5,
      areaUnit: 'acre',
      labReference: 'DEMO-SAMPLE-01',
      reportDate: new Date().toISOString().slice(0, 10),
    });
    setActiveSection('analysis');
    setViewingResult(false);
    window.scrollTo({ top: 0 });
  };

  const navItems: Array<{ id: NavSection; label: string }> = [
    { id: 'dashboard', label: t(UI_TEXT.nav.dashboard, lang) },
    { id: 'analysis', label: t(UI_TEXT.nav.analysis, lang) },
    { id: 'recommendations', label: t(UI_TEXT.nav.recommendations, lang) },
    { id: 'library', label: t(UI_TEXT.nav.library, lang) },
    { id: 'history', label: t(UI_TEXT.nav.history, lang) },
    { id: 'about', label: t(UI_TEXT.nav.about, lang) },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
      {/* Traditional Clean White Header & Navigation */}
      <header className="border-b border-[#D1D5DB] bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Top Brand Row */}
          <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="text-left cursor-pointer"
            >
              <FertiGuideLogo size="md" />
              <div className="mt-0.5 text-xs text-[#4B5563]">
                {t(UI_TEXT.tagline, lang)}
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))}
                className="inline-flex items-center gap-1.5 rounded border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#F9FAFB] whitespace-nowrap cursor-pointer"
                aria-label="Switch language between English and Tamil"
              >
                <Languages className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
                <span>{t(UI_TEXT.header.languageLabel, lang)}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="rounded border border-[#D1D5DB] p-1.5 text-[#14532D] hover:bg-[#F9FAFB] md:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Desktop Horizontal Navigation Bar */}
          <nav
            className="hidden md:flex items-center gap-6 overflow-x-auto"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-2.5 text-sm border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#166534] font-semibold text-[#14532D]'
                      : 'border-transparent text-[#374151] hover:text-[#14532D] hover:border-[#D1D5DB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Navigation Dropdown */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-2 border-t border-[#E5E7EB] space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`block w-full text-left px-3 py-2 text-sm rounded ${
                      isActive
                        ? 'bg-[#F0FDF4] font-bold text-[#14532D]'
                        : 'text-[#374151] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Page Content */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {activeSection === 'dashboard' && (
          <DashboardView
            lang={lang}
            history={history}
            onNavigate={handleNavigate}
            onOpenRecord={handleOpenRecord}
            onStartDemoSample={handleStartDemoSample}
          />
        )}

        {activeSection === 'analysis' &&
          (viewingResult && activeRecord ? (
            <SoilAnalysisResultView
              record={activeRecord}
              lang={lang}
              onAnalyzeAnother={() => setViewingResult(false)}
              onBackToDashboard={() => handleNavigate('dashboard')}
              onRerunMLPrediction={handleRerunMLPrediction}
            />
          ) : (
            <SoilAnalysisFormView
              lang={lang}
              initialInput={prefillInput}
              onAnalyze={handleAnalyzeSoil}
            />
          ))}

        {activeSection === 'recommendations' && (
          <RecommendationsView
            lang={lang}
            activeRecord={activeRecord}
            onNavigate={handleNavigate}
            onOpenFullResult={handleOpenRecord}
          />
        )}

        {activeSection === 'library' && <FertilizerLibraryView lang={lang} />}

        {activeSection === 'history' && (
          <HistoryView
            lang={lang}
            history={history}
            onOpenRecord={handleOpenRecord}
            onDeleteRecord={handleDeleteRecord}
            onClearHistory={handleClearHistory}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'about' && <AboutView lang={lang} />}
      </main>

      {/* Clean Traditional Footer */}
      <footer className="no-print border-t border-[#D1D5DB] bg-[#F9FAFB] px-4 py-4 sm:px-6 text-xs text-[#4B5563]">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <strong>FERTIGUIDE</strong> — {t(UI_TEXT.projectTitle, lang)}
          </span>
          <span>
            {lang === 'ta'
              ? 'TNAU & ICAR தரநிலைகள் அடிப்படையில்'
              : 'Based on TNAU & ICAR Soil Fertility Reference Standards'}
          </span>
        </div>
      </footer>
    </div>
  );
}
