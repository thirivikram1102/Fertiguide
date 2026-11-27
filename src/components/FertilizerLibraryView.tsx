import { useState } from 'react';
import { FERTILIZER_LIBRARY } from '../data/fertilizers';
import { UI_TEXT, t } from '../data/translations';
import { FertilizerCategory, Language } from '../types/zerra';

interface FertilizerLibraryViewProps {
  lang: Language;
}

type FilterOption = 'all' | FertilizerCategory;

export function FertilizerLibraryView({ lang }: FertilizerLibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('all');
  const [compareIds, setCompareIds] = useState<string[]>(['dap', 'ssp']);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedFertilizers = FERTILIZER_LIBRARY.filter((f) => compareIds.includes(f.id));

  const filteredFertilizers = FERTILIZER_LIBRARY.filter((item) => {
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCategory;
    const haystack = [
      item.name.en,
      item.name.ta,
      item.formula,
      item.nutrientsSupplied.en,
      item.nutrientsSupplied.ta,
      item.deficienciesAddressed.en,
      item.deficienciesAddressed.ta,
    ]
      .join(' ')
      .toLowerCase();
    return matchesCategory && haystack.includes(q);
  });

  const filterTabs: Array<{ key: FilterOption; label: string }> = [
    { key: 'all', label: t(UI_TEXT.library.filters.all, lang) },
    { key: 'nitrogen', label: t(UI_TEXT.library.filters.nitrogen, lang) },
    { key: 'phosphorus', label: t(UI_TEXT.library.filters.phosphorus, lang) },
    { key: 'potassium', label: t(UI_TEXT.library.filters.potassium, lang) },
    { key: 'compound', label: t(UI_TEXT.library.filters.compound, lang) },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <section className="border-b border-[#E5E7EB] pb-5 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#14532D]">
              {t(UI_TEXT.library.title, lang)}
            </h1>
            <p className="mt-1 text-sm text-[#4B5563]">
              {t(UI_TEXT.library.subtitle, lang)}
            </p>
          </div>
          <div className="text-xs font-bold text-[#4B5563] tabular-nums whitespace-nowrap">
            {filteredFertilizers.length} / {FERTILIZER_LIBRARY.length}{' '}
            {lang === 'ta' ? 'உரங்கள்' : 'fertilizers'}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(UI_TEXT.library.searchPlaceholder, lang)}
              className="w-full rounded border border-[#9CA3AF] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#166534] focus:outline-none"
            />
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => {
              const active = categoryFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`rounded border px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#166534] bg-[#166534] text-white'
                      : 'border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fertilizer Comparison Table */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#14532D]">
            {lang === 'ta' ? 'உரங்கள் ஒப்பீடு (Fertilizer Comparison)' : 'Fertilizer Comparison'}
          </h2>
          <div className="flex items-center gap-3 text-xs text-[#4B5563]">
            <span>
              {lang === 'ta'
                ? 'கீழே உள்ள பட்டியலில் 2 அல்லது 3 உரங்களைத் தேர்ந்தெடுக்கவும்'
                : 'Select up to 3 fertilizers from the table below to compare'}
            </span>
            {comparedFertilizers.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="font-bold text-[#14532D] underline cursor-pointer"
              >
                {lang === 'ta' ? 'அழி' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        {comparedFertilizers.length < 2 ? (
          <div className="border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs text-[#4B5563]">
            {lang === 'ta'
              ? 'ஒப்பீட்டு அட்டவணையைப் பார்க்க குறைந்தது 2 உரங்களைத் தேர்ந்தெடுக்கவும்.'
              : 'Select at least 2 fertilizers below to view their side-by-side comparison.'}
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#E5E7EB]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-[#374151]">
                  <th className="py-2 px-3 font-bold">
                    {lang === 'ta' ? 'அம்சம்' : 'Attribute'}
                  </th>
                  {comparedFertilizers.map((cf) => (
                    <th key={cf.id} className="py-2 px-3 font-bold text-[#14532D]">
                      {cf.name[lang]} ({cf.formula})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                <tr>
                  <td className="py-2 px-3 font-bold text-[#374151]">N / P₂O₅ / K₂O</td>
                  {comparedFertilizers.map((cf) => (
                    <td key={cf.id} className="py-2 px-3 font-bold text-[#166534] tabular-nums">
                      {cf.composition.n}% / {cf.composition.p2o5}% / {cf.composition.k2o}%
                      {cf.composition.s ? ` + ${cf.composition.s}% S` : ''}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold text-[#374151]">
                    {lang === 'ta' ? 'நீக்கும் குறைபாடு' : 'Deficiency Addressed'}
                  </td>
                  {comparedFertilizers.map((cf) => (
                    <td key={cf.id} className="py-2 px-3 text-[#374151]">
                      {cf.deficienciesAddressed[lang]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold text-[#374151]">
                    {lang === 'ta' ? 'முன்னெச்சரிக்கை' : 'Precautions'}
                  </td>
                  {comparedFertilizers.map((cf) => (
                    <td key={cf.id} className="py-2 px-3 text-[#854D0E]">
                      {cf.precautions[lang]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Fertilizer Reference Table */}
      {filteredFertilizers.length === 0 ? (
        <div className="border border-[#D1D5DB] bg-[#F9FAFB] p-8 text-center text-sm text-[#4B5563]">
          {lang === 'ta'
            ? 'உங்கள் தேடலுக்குப் பொருந்தும் உரங்கள் எதுவும் இல்லை.'
            : 'No fertilizers match your search criteria.'}
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#D1D5DB]">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#D1D5DB] text-xs text-[#374151]">
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'உரம் & சூத்திரம்' : 'Fertilizer & Grade'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'சத்துக்கள்' : 'Nutrients Supplied'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'நீக்கும் குறைபாடு & நன்மை' : 'Deficiencies & Advantages'}
                </th>
                <th className="py-2.5 px-3 font-bold">
                  {lang === 'ta' ? 'முன்னெச்சரிக்கை' : 'Precautions'}
                </th>
                <th className="py-2.5 px-3 text-right font-bold">
                  {lang === 'ta' ? 'ஒப்பிடு' : 'Compare'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredFertilizers.map((fert) => {
                const isCompared = compareIds.includes(fert.id);
                return (
                  <tr key={fert.id} className="align-top hover:bg-[#F9FAFB]">
                    <td className="py-3 px-3">
                      <div className="font-bold text-[#14532D]">{fert.name[lang]}</div>
                      <div className="text-xs font-bold text-[#166534] tabular-nums">
                        {fert.formula}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#374151]">
                      <div>{fert.nutrientsSupplied[lang]}</div>
                      <div className="mt-1 text-[#4B5563] tabular-nums">
                        N: {fert.composition.n}% · P₂O₅: {fert.composition.p2o5}% · K₂O:{' '}
                        {fert.composition.k2o}%
                        {fert.composition.s ? ` · S: ${fert.composition.s}%` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#374151] space-y-1 leading-relaxed">
                      <div>
                        <strong>{lang === 'ta' ? 'குறைபாடு: ' : 'Targets: '}</strong>
                        {fert.deficienciesAddressed[lang]}
                      </div>
                      <div className="text-[#4B5563]">{fert.advantages[lang]}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-[#854D0E] leading-relaxed">
                      {fert.precautions[lang]}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleCompare(fert.id)}
                        className={`rounded border px-2.5 py-1 text-xs font-bold whitespace-nowrap cursor-pointer ${
                          isCompared
                            ? 'border-[#166534] bg-[#F0FDF4] text-[#166534]'
                            : 'border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        {isCompared
                          ? lang === 'ta'
                            ? 'தேர்ந்தெடுக்கப்பட்டது'
                            : 'Selected'
                          : lang === 'ta'
                          ? 'ஒப்பிடு'
                          : 'Compare'}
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
