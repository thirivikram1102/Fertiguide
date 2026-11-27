import { useState } from 'react';
import { CROP_PROFILES } from '../data/crops';
import { UI_TEXT, t } from '../data/translations';
import { FutureDigitalSensorAdapter } from '../engine/soilAnalysis';
import {
  AreaUnit,
  Language,
  NutrientUnit,
  PhosphorusMethod,
  SoilAnalysisInput,
  SoilType,
} from '../types/zerra';

interface SoilAnalysisFormViewProps {
  lang: Language;
  initialInput?: SoilAnalysisInput | null;
  onAnalyze: (input: SoilAnalysisInput) => void;
}

interface DemoPreset {
  id: string;
  label: { en: string; ta: string };
  note: { en: string; ta: string };
  input: SoilAnalysisInput;
}

const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'paddy_low_nk',
    label: { en: 'Sample 1: Paddy (Low N & K)', ta: 'மாதிரி 1: நெல் (N & K குறைவு)' },
    note: { en: 'N=195, P=16, K=92 kg/ha', ta: 'N=195, P=16, K=92 kg/ha' },
    input: {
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
    },
  },
  {
    id: 'groundnut_low_p_high_n',
    label: { en: 'Sample 2: Groundnut (Low P, High N)', ta: 'மாதிரி 2: நிலக்கடலை (P குறைவு, N அதிகம்)' },
    note: { en: 'N=380, P=7.5, K=145 kg/ha', ta: 'N=380, P=7.5, K=145 kg/ha' },
    input: {
      nitrogen: 380,
      phosphorus: 7.5,
      potassium: 145,
      unit: 'kg/ha',
      phosphorusMethod: 'olsen',
      soilType: 'red_sandy_loam',
      cropId: 'groundnut',
      landArea: 1,
      areaUnit: 'hectare',
      labReference: 'DEMO-SAMPLE-02',
      reportDate: new Date().toISOString().slice(0, 10),
    },
  },
  {
    id: 'tomato_all_low',
    label: { en: 'Sample 3: Tomato (N, P, K Deficient)', ta: 'மாதிரி 3: தக்காளி (NPK குறைவு)' },
    note: { en: 'N=210, P=8, K=95 kg/ha', ta: 'N=210, P=8, K=95 kg/ha' },
    input: {
      nitrogen: 210,
      phosphorus: 8,
      potassium: 95,
      unit: 'kg/ha',
      phosphorusMethod: 'olsen',
      soilType: 'clay_loam',
      cropId: 'tomato',
      landArea: 50,
      areaUnit: 'cent',
      labReference: 'DEMO-SAMPLE-03',
      reportDate: new Date().toISOString().slice(0, 10),
    },
  },
];

export function SoilAnalysisFormView({
  lang,
  initialInput,
  onAnalyze,
}: SoilAnalysisFormViewProps) {
  const [nitrogen, setNitrogen] = useState<string>(
    initialInput ? String(initialInput.nitrogen) : ''
  );
  const [phosphorus, setPhosphorus] = useState<string>(
    initialInput ? String(initialInput.phosphorus) : ''
  );
  const [potassium, setPotassium] = useState<string>(
    initialInput ? String(initialInput.potassium) : ''
  );
  const [unit, setUnit] = useState<NutrientUnit>(initialInput?.unit ?? 'kg/ha');
  const [phosphorusMethod, setPhosphorusMethod] = useState<PhosphorusMethod>(
    initialInput?.phosphorusMethod ?? 'olsen'
  );
  const [soilType, setSoilType] = useState<SoilType>(initialInput?.soilType ?? 'clay_loam');
  const [cropId, setCropId] = useState<string>(initialInput?.cropId ?? 'paddy');
  const [landArea, setLandArea] = useState<string>(
    initialInput ? String(initialInput.landArea) : '1'
  );
  const [areaUnit, setAreaUnit] = useState<AreaUnit>(initialInput?.areaUnit ?? 'acre');
  const [labReference, setLabReference] = useState<string>(initialInput?.labReference ?? '');
  const [reportDate, setReportDate] = useState<string>(initialInput?.reportDate ?? '');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const applyPreset = (preset: DemoPreset) => {
    setNitrogen(String(preset.input.nitrogen));
    setPhosphorus(String(preset.input.phosphorus));
    setPotassium(String(preset.input.potassium));
    setUnit(preset.input.unit);
    setPhosphorusMethod(preset.input.phosphorusMethod);
    setSoilType(preset.input.soilType);
    setCropId(preset.input.cropId);
    setLandArea(String(preset.input.landArea));
    setAreaUnit(preset.input.areaUnit);
    setLabReference(preset.input.labReference ?? '');
    setReportDate(preset.input.reportDate ?? '');
    setErrorMsg('');
  };

  const handleReset = () => {
    setNitrogen('');
    setPhosphorus('');
    setPotassium('');
    setUnit('kg/ha');
    setPhosphorusMethod('olsen');
    setSoilType('clay_loam');
    setCropId('paddy');
    setLandArea('1');
    setAreaUnit('acre');
    setLabReference('');
    setReportDate('');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nVal = Number(nitrogen);
    const pVal = Number(phosphorus);
    const kVal = Number(potassium);
    const areaVal = landArea.trim() === '' ? 0 : Number(landArea);

    if (
      nitrogen.trim() === '' ||
      phosphorus.trim() === '' ||
      potassium.trim() === '' ||
      !Number.isFinite(nVal) ||
      !Number.isFinite(pVal) ||
      !Number.isFinite(kVal)
    ) {
      setErrorMsg(
        lang === 'ta'
          ? 'தயவுசெய்து தழை (N), மணி (P), மற்றும் சாம்பல் (K) சத்துக்களுக்குச் சரியான எண்களை உள்ளிடவும்.'
          : 'Please enter valid numeric values for Nitrogen (N), Phosphorus (P), and Potassium (K).'
      );
      return;
    }

    if (nVal < 0 || pVal < 0 || kVal < 0 || nVal > 5000 || pVal > 5000 || kVal > 5000) {
      setErrorMsg(
        lang === 'ta'
          ? 'NPK மதிப்புகள் 0 முதல் 5000 வரை இருக்க வேண்டும். உங்கள் ஆய்வக அறிக்கையைச் சரிபார்க்கவும்.'
          : 'NPK values must be between 0 and 5000. Please verify the numbers on your soil test report.'
      );
      return;
    }

    if (landArea.trim() !== '' && (!Number.isFinite(areaVal) || areaVal < 0)) {
      setErrorMsg(
        lang === 'ta'
          ? 'நில அளவு 0 அல்லது அதற்கு மேற்பட்ட எண்ணாக இருக்க வேண்டும்.'
          : 'Land area must be zero or a positive number.'
      );
      return;
    }

    setErrorMsg('');
    onAnalyze({
      nitrogen: nVal,
      phosphorus: pVal,
      potassium: kVal,
      unit,
      phosphorusMethod,
      soilType,
      cropId,
      landArea: areaVal,
      areaUnit,
      labReference: labReference.trim() || undefined,
      reportDate: reportDate || undefined,
    });
  };

  const selectedCrop = CROP_PROFILES.find((c) => c.id === cropId);

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="border-b border-[#E5E7EB] pb-4">
        <h1 className="text-2xl font-semibold text-[#14532D]">
          {t(UI_TEXT.analysisForm.pageTitle, lang)}
        </h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          {t(UI_TEXT.analysisForm.pageSubtitle, lang)}
        </p>
      </div>

      {/* Mandatory Notice */}
      <div
        role="note"
        className="border border-[#86EFAC] bg-[#F0FDF4] px-4 py-3 text-sm text-[#14532D]"
      >
        <strong>{lang === 'ta' ? 'குறிப்பு: ' : 'Note: '}</strong>
        {t(UI_TEXT.labBannerMessage, lang)}
      </div>

      {/* Demonstration Sample Presets */}
      <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-4">
        <div className="mb-2 text-xs font-semibold text-[#14532D]">
          {t(UI_TEXT.analysisForm.demoSectionTitle, lang)}
        </div>
        <div className="flex flex-wrap gap-2">
          {DEMO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs text-[#1F2937] hover:border-[#166534] hover:bg-[#F0FDF4] cursor-pointer"
            >
              <strong>{preset.label[lang]}</strong> ({preset.note[lang]})
            </button>
          ))}
        </div>
      </div>

      {/* Main Soil Input Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-[#D1D5DB] bg-white p-6 space-y-6"
      >
        <div>
          <h2 className="text-base font-semibold text-[#14532D] border-b border-[#E5E7EB] pb-2 mb-4">
            {lang === 'ta'
              ? '1. ஆய்வக அறிக்கையிலிருந்து NPK மதிப்புகள்'
              : '1. Soil Testing Laboratory NPK Values'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="input-n"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.nitrogenLabel, lang)}
              </label>
              <input
                id="input-n"
                type="number"
                step="0.1"
                min="0"
                max="5000"
                required
                placeholder={lang === 'ta' ? 'எ.கா. 240' : 'e.g. 240'}
                value={nitrogen}
                onChange={(e) => setNitrogen(e.target.value)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-p"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.phosphorusLabel, lang)}
              </label>
              <input
                id="input-p"
                type="number"
                step="0.1"
                min="0"
                max="5000"
                required
                placeholder={lang === 'ta' ? 'எ.கா. 14' : 'e.g. 14'}
                value={phosphorus}
                onChange={(e) => setPhosphorus(e.target.value)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-k"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.potassiumLabel, lang)}
              </label>
              <input
                id="input-k"
                type="number"
                step="0.1"
                min="0"
                max="5000"
                required
                placeholder={lang === 'ta' ? 'எ.கா. 160' : 'e.g. 160'}
                value={potassium}
                onChange={(e) => setPotassium(e.target.value)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#14532D] border-b border-[#E5E7EB] pb-2 mb-4">
            {lang === 'ta'
              ? '2. அலகு மற்றும் பரிசோதனை விவரங்கள்'
              : '2. Report Units, Testing Method & Soil Type'}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="select-unit"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.unitLabel, lang)}
              </label>
              <select
                id="select-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as NutrientUnit)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              >
                {(['kg/ha', 'ppm', 'mg/100g', 'lbs/acre'] as NutrientUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {UI_TEXT.units[u][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="select-pmethod"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.pMethodLabel, lang)}
              </label>
              <select
                id="select-pmethod"
                value={phosphorusMethod}
                onChange={(e) => setPhosphorusMethod(e.target.value as PhosphorusMethod)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              >
                {(['olsen', 'bray'] as PhosphorusMethod[]).map((m) => (
                  <option key={m} value={m}>
                    {UI_TEXT.pMethods[m][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="select-soil"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.soilTypeLabel, lang)}
              </label>
              <select
                id="select-soil"
                value={soilType}
                onChange={(e) => setSoilType(e.target.value as SoilType)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              >
                {(
                  [
                    'clay_loam',
                    'red_sandy_loam',
                    'black_cotton',
                    'alluvial',
                    'lateritic',
                  ] as SoilType[]
                ).map((s) => (
                  <option key={s} value={s}>
                    {UI_TEXT.soilTypes[s][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-[#14532D] border-b border-[#E5E7EB] pb-2 mb-4">
            {lang === 'ta' ? '3. பயிர் மற்றும் நில அளவு' : '3. Crop Selection & Land Area'}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-6">
              <label
                htmlFor="select-crop"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.cropLabel, lang)}
              </label>
              <select
                id="select-crop"
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              >
                {CROP_PROFILES.map((crop) => (
                  <option key={crop.id} value={crop.id}>
                    {crop.name[lang]} — {crop.category[lang]}
                  </option>
                ))}
              </select>
              {selectedCrop && (
                <p className="mt-1 text-xs text-[#4B5563]">
                  {selectedCrop.referenceSource[lang]}
                </p>
              )}
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="input-area"
                className="block text-sm font-semibold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.landAreaLabel, lang)}
              </label>
              <input
                id="input-area"
                type="number"
                step="0.01"
                min="0"
                placeholder="1"
                value={landArea}
                onChange={(e) => setLandArea(e.target.value)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="select-area-unit"
                className="block text-sm font-bold text-[#1F2937] mb-1"
              >
                {t(UI_TEXT.analysisForm.areaUnitLabel, lang)}
              </label>
              <select
                id="select-area-unit"
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
              >
                {(['acre', 'hectare', 'cent'] as AreaUnit[]).map((au) => (
                  <option key={au} value={au}>
                    {UI_TEXT.areaUnits[au][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#E5E7EB] pt-4">
          <div>
            <label
              htmlFor="input-lab-ref"
              className="block text-sm font-bold text-[#374151] mb-1"
            >
              {t(UI_TEXT.analysisForm.labRefLabel, lang)}
            </label>
            <input
              id="input-lab-ref"
              type="text"
              placeholder={lang === 'ta' ? 'எ.கா. TN-SHC-2026-412' : 'e.g. TN-SHC-2026-412'}
              value={labReference}
              onChange={(e) => setLabReference(e.target.value)}
              className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="input-report-date"
              className="block text-sm font-bold text-[#374151] mb-1"
            >
              {t(UI_TEXT.analysisForm.reportDateLabel, lang)}
            </label>
            <input
              id="input-report-date"
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-sm font-bold text-[#B91C1C]"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="rounded border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-bold text-[#374151] hover:bg-[#F9FAFB] cursor-pointer"
          >
            {t(UI_TEXT.analysisForm.resetBtn, lang)}
          </button>

          <button
            type="submit"
            className="rounded border border-[#166534] bg-[#166534] px-6 py-2 text-sm font-bold text-white hover:bg-[#14532D] cursor-pointer"
          >
            {t(UI_TEXT.analysisForm.analyzeBtn, lang)}
          </button>
        </div>
      </form>

      {/* Future Sensor Architecture Readiness Note */}
      <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-4 text-xs text-[#4B5563]">
        <div className="font-bold text-[#14532D]">
          {t(UI_TEXT.analysisForm.sensorTitle, lang)}
        </div>
        <div className="mt-0.5 font-bold">
          {FutureDigitalSensorAdapter.isHardwareConnected
            ? 'Hardware Connected'
            : t(UI_TEXT.analysisForm.sensorStatus, lang)}
        </div>
        <p className="mt-1 leading-relaxed">{t(UI_TEXT.analysisForm.sensorDesc, lang)}</p>
      </div>
    </div>
  );
}
