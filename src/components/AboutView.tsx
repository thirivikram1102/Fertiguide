import { UI_TEXT, t } from '../data/translations';
import { Language } from '../types/zerra';

interface AboutViewProps {
  lang: Language;
}

export function AboutView({ lang }: AboutViewProps) {
  const workflowSteps = [
    { en: 'Soil Sample Collection from Field', ta: 'விளைநிலத்திலிருந்து மண் மாதிரி சேகரிப்பு' },
    { en: 'Authorized Soil Testing Laboratory', ta: 'அங்கீகரிக்கப்பட்ட மண் பரிசோதனை ஆய்வகம்' },
    { en: 'NPK Values Obtained from Lab Report', ta: 'ஆய்வக அறிக்கையிலிருந்து NPK மதிப்புகள்' },
    { en: 'Manual Input into FERTIGUIDE', ta: 'FERTIGUIDE தளத்தில் மதிப்புகளை உள்ளிடுதல்' },
    { en: 'Cultivated Crop Selection', ta: 'சாகுபடி பயிரைத் தேர்ந்தெடுத்தல்' },
    { en: 'Soil Nutrient Analysis Engine', ta: 'மண் ஊட்டச்சத்து பகுப்பாய்வு' },
    { en: 'N / P / K Deficiency Identification', ta: 'N / P / K குறைபாடு கண்டறிதல்' },
    { en: 'Smart Fertilizer Recommendation', ta: 'சரியான உரப் பரிந்துரை' },
    { en: 'Application Guidance & Precautions', ta: 'உரமிடும் முறை & முன்னெச்சரிக்கைகள்' },
    { en: 'Report Generation & Saved History', ta: 'அறிக்கை பதிவிறக்கம் & வரலாறு சேமிப்பு' },
  ];

  const challenges = [
    {
      en: 'Technical soil testing reports can be difficult for some farmers to interpret directly.',
      ta: 'தொழில்நுட்ப மண் பரிசோதனை அறிக்கைகளைப் புரிந்துகொள்வது சில விவசாயிகளுக்குக் கடினமாக இருக்கலாம்.',
    },
    {
      en: 'Selecting the right fertilizer matching specific soil nutrient levels can be confusing.',
      ta: 'மண் சத்துக்களின் அளவிற்கு ஏற்ப சரியான உரத்தைத் தேர்ந்தெடுப்பதில் குழப்பம் ஏற்படலாம்.',
    },
    {
      en: 'Identifying which exact nutrient (N, P, or K) is deficient is often unclear without clear status indicators.',
      ta: 'எந்த ஊட்டச்சத்து (N, P, அல்லது K) குறைவாக உள்ளது என்பதைத் துல்லியமாக அறிவது கடினமாக இருக்கலாம்.',
    },
    {
      en: 'Applying fertilizers without accounting for crop requirements can lead to unnecessary application.',
      ta: 'பயிர் தேவைகளைக் கருத்தில் கொள்ளாமல் உரமிடுவதால் தேவையற்ற உரச் செலவு ஏற்படலாம்.',
    },
    {
      en: 'Calculating fertilizer quantities from nutrient percentages requires specialized agronomic knowledge.',
      ta: 'உர அளவுகளைத் துல்லியமாகக் கணக்கிடுவதற்கு வேளாண் அறிவியல் அறிவு தேவைப்படுகிறது.',
    },
    {
      en: 'Maintaining and comparing past soil test reports across seasons can be challenging on paper.',
      ta: 'முந்தைய மண் பரிசோதனை அறிக்கைகளைப் பாதுகாத்து ஒப்பிட்டுப் பார்ப்பது சிரமமாக இருக்கலாம்.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Project Introduction */}
      <section className="border-b border-[#E5E7EB] pb-5 space-y-2">
        <div className="text-xs font-bold text-[#166534]">
          {UI_TEXT.brandName} · {t(UI_TEXT.tagline, lang)}
        </div>
        <h1 className="text-2xl font-bold text-[#14532D]">
          {t(UI_TEXT.projectTitle, lang)}
        </h1>
        <p className="text-sm leading-relaxed text-[#374151]">
          {lang === 'ta'
            ? 'FERTIGUIDE என்பது விவசாயிகள் தங்கள் மண் பரிசோதனை அறிக்கைகளை எளிதில் புரிந்துகொண்டு, பயிர் தேவைக்கேற்ப சரியான உரங்களைத் தேர்ந்தெடுக்க உதவும் அறிவியல் பூர்வமான உரப் பரிந்துரை தளமாகும். FERTIGUIDE நேரடியாக மண் பரிசோதனை செய்வதில்லை; ஆய்வக அறிக்கை மதிப்புகளை அடிப்படையாகக் கொண்டு செயல்படுகிறது.'
            : 'FERTIGUIDE is a crop-specific fertilizer recommendation platform that helps farmers interpret laboratory soil test reports, detect Nitrogen (N), Phosphorus (P), and Potassium (K) deficiencies, compare fertilizers, and follow safe application guidance. FERTIGUIDE does not perform physical soil testing directly; it uses readings from authorized soil testing laboratories.'}
        </p>
      </section>

      {/* Objectives & Proposed Solution */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="border border-[#D1D5DB] bg-white p-5 space-y-2">
          <h2 className="text-base font-bold text-[#14532D]">
            {lang === 'ta' ? 'திட்டத்தின் நோக்கம் (Objectives)' : 'Project Objective'}
          </h2>
          <p className="text-sm leading-relaxed text-[#374151]">
            {lang === 'ta'
              ? 'எளிய டிஜிட்டல் தளம் மூலம் விவசாயிகள் மண்ணில் உள்ள NPK சத்துக் குறைபாடுகளைக் கண்டறிந்து, பயிர் சார்ந்த ஊட்டச்சத்து தேவைகளுக்கு ஏற்ப பொருத்தமான உரங்களைத் தேர்ந்தெடுக்க உதவுவதே இதன் நோக்கமாகும்.'
              : 'To help farmers identify soil NPK deficiencies and select suitable fertilizers based on crop-specific nutrient requirements using a clear, practical web application.'}
          </p>
        </div>

        <div className="border border-[#D1D5DB] bg-white p-5 space-y-2">
          <h2 className="text-base font-bold text-[#14532D]">
            {lang === 'ta' ? 'முன்மொழியப்பட்ட தீர்வு (Proposed Solution)' : 'Proposed Solution'}
          </h2>
          <p className="text-sm leading-relaxed text-[#374151]">
            {lang === 'ta'
              ? 'FERTIGUIDE ஆய்வக மண் பரிசோதனை மதிப்புகளைப் பகுப்பாய்வு செய்து, பயிர் சார்ந்த சத்துக் குறைபாடுகளைக் கண்டறிந்து, தகுந்த உரங்களைப் பரிந்துரைப்பதோடு, உர ஒப்பீடு, பயன்பாட்டு வழிகாட்டுதல் மற்றும் பதிவிறக்கக்கூடிய அறிக்கைகளை வழங்குகிறது.'
              : 'FERTIGUIDE analyzes laboratory soil test values, detects crop-specific nutrient deficiencies, recommends and compares appropriate fertilizers with application guidance, and maintains downloadable soil analysis history.'}
          </p>
        </div>
      </section>

      {/* Existing Challenges */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-2">
        <h2 className="text-base font-bold text-[#14532D]">
          {lang === 'ta'
            ? 'விவசாயிகள் எதிர்கொள்ளும் நடைமுறை சவால்கள்'
            : 'Practical Challenges Addressed by FERTIGUIDE'}
        </h2>
        <ul className="space-y-1.5 text-sm text-[#374151] list-disc pl-5">
          {challenges.map((c, i) => (
            <li key={i}>{c[lang]}</li>
          ))}
        </ul>
      </section>

      {/* Core 10-Step Workflow */}
      <section className="border border-[#D1D5DB] bg-white p-5 space-y-3">
        <h2 className="text-base font-bold text-[#14532D]">
          {lang === 'ta'
            ? 'FERTIGUIDE செயல்முறை வரிசை'
            : 'Core FERTIGUIDE Fertilizer Recommendation Workflow'}
        </h2>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#374151] list-decimal pl-5">
          {workflowSteps.map((step, idx) => (
            <li key={idx}>{step[lang]}</li>
          ))}
        </ol>
      </section>

      {/* Reference Standards */}
      <section className="border border-[#D1D5DB] bg-[#F9FAFB] p-5 space-y-1.5 text-xs text-[#4B5563]">
        <h2 className="text-sm font-bold text-[#14532D]">
          {lang === 'ta' ? 'வேளாண் அறிவியல் ஆதாரங்கள்' : 'Agricultural Reference Standards'}
        </h2>
        <p>
          1. Tamil Nadu Agricultural University (TNAU) Crop Production Guide (Agriculture &
          Horticulture) — Crop-specific Recommended Dose of Fertilizers (RDF) and split schedules.
        </p>
        <p>
          2. ICAR-Indian Institute of Soil Science (IISS) & National Soil Health Card Guidelines —
          Available N (Alkaline KMnO₄), Available P (Olsen&apos;s NaHCO₃ & Bray No. 1), and
          Available K (Neutral Normal NH₄OAc) soil fertility thresholds and adjustment practice.
        </p>
      </section>
    </div>
  );
}
