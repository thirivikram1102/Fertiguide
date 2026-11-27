import { AnalysisHistoryRecord, Language } from '../types/zerra';

const HISTORY_STORAGE_KEY = 'fertiguide_analysis_history_v1';
const LEGACY_HISTORY_STORAGE_KEY = 'zerra_analysis_history_v1';
const LANGUAGE_STORAGE_KEY = 'fertiguide_language_v1';
const LEGACY_LANGUAGE_STORAGE_KEY = 'zerra_language_v1';

export function loadHistory(): AnalysisHistoryRecord[] {
  try {
    const raw =
      localStorage.getItem(HISTORY_STORAGE_KEY) ??
      localStorage.getItem(LEGACY_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(records: AnalysisHistoryRecord[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function loadLanguage(): Language {
  try {
    const saved =
      localStorage.getItem(LANGUAGE_STORAGE_KEY) ??
      localStorage.getItem(LEGACY_LANGUAGE_STORAGE_KEY);
    return saved === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}
