import { Language, NavSection, PhosphorusMethod, SoilType, AreaUnit, NutrientUnit } from '../types/zerra';

export const UI_TEXT = {
  brandName: 'FERTIGUIDE',
  tagline: {
    en: 'Right Nutrients. Right Fertilizer. Better Growth.',
    ta: 'சரியான ஊட்டச்சத்து. சரியான உரம். சிறந்த விளைச்சல்.',
  },
  projectTitle: {
    en: 'AI-Based Soil Nutrient Analysis and Crop-Specific Fertilizer Recommendation System',
    ta: 'செயற்கை நுண்ணறிவு அடிப்படையிலான மண் ஊட்டச்சத்து பகுப்பாய்வு மற்றும் பயிர் சார்ந்த உரப் பரிந்துரை அமைப்பு',
  },
  nav: {
    dashboard: { en: 'Dashboard', ta: 'முகப்பு' },
    analysis: { en: 'Soil Analysis', ta: 'மண் பகுப்பாய்வு' },
    recommendations: { en: 'Fertilizer Recommendations', ta: 'உரப் பரிந்துரைகள்' },
    library: { en: 'Fertilizer Library', ta: 'உரக் களஞ்சியம்' },
    history: { en: 'Analysis History', ta: 'பகுப்பாய்வு வரலாறு' },
    about: { en: 'About FERTIGUIDE', ta: 'FERTIGUIDE பற்றி' },
  } satisfies Record<NavSection, { en: string; ta: string }>,
  header: {
    newAnalysis: { en: 'Analyze Soil', ta: 'மண் பரிசோதனை' },
    languageLabel: { en: 'தமிழ்', ta: 'English' },
  },
  labBannerMessage: {
    en: 'Enter NPK values from your soil testing report for reliable analysis. Sample values are provided only for demonstration.',
    ta: 'நம்பகமான பகுப்பாய்விற்கு உங்கள் மண் பரிசோதனை அறிக்கையில் உள்ள NPK மதிப்புகளை உள்ளிடவும். மாதிரி மதிப்புகள் செயல்முறை விளக்கத்திற்காக மட்டுமே வழங்கப்பட்டுள்ளன.',
  },
  dashboard: {
    welcomeTitle: {
      en: 'Smart crop-specific fertilizer recommendations from your soil test.',
      ta: 'உங்கள் மண் பரிசோதனை அறிக்கையின் அடிப்படையில் துல்லியமான உரப் பரிந்துரைகள்.',
    },
    welcomeSubtitle: {
      en: 'Enter N, P, and K values from an authorized soil testing laboratory to detect crop-specific nutrient deficiencies, compare suitable fertilizers, get application guidance, and download reports.',
      ta: 'அங்கீகரிக்கப்பட்ட மண் பரிசோதனை ஆய்வக அறிக்கையில் உள்ள தழை (N), மணி (P), மற்றும் சாம்பல் (K) சத்து மதிப்புகளை உள்ளிட்டு பயிர் சார்ந்த குறைபாடுகளையும் சரியான உரங்களையும் கண்டறியுங்கள்.',
    },
    startAnalysisBtn: { en: 'Start Soil Analysis', ta: 'மண் பகுப்பாய்வைத் தொடங்குங்கள்' },
    loadDemoBtn: { en: 'Try Demonstration Sample', ta: 'மாதிரி அளவுடன் சோதிக்கவும்' },
    totalAnalyses: { en: 'Total Analyses', ta: 'மொத்த பகுப்பாய்வுகள்' },
    deficienciesIdentified: { en: 'Deficient Nutrients Found', ta: 'கண்டறியப்பட்ட குறைபாடுகள்' },
    recentCrop: { en: 'Most Recent Crop', ta: 'சமீபத்திய பயிர்' },
    validatedCrops: { en: 'Validated Crop Standards', ta: 'சரிபார்க்கப்பட்ட பயிர் தரவுகள்' },
    noneYet: { en: 'No analyses yet', ta: 'இதுவரை இல்லை' },
    deficiencySummaryTitle: { en: 'Nutrient Deficiency Summary', ta: 'ஊட்டச்சத்து குறைபாடு சுருக்கம்' },
    fertilizerSummaryTitle: { en: 'Fertilizer Recommendation Summary', ta: 'பரிந்துரைக்கப்பட்ட உரங்கள்' },
    recentAnalysesTitle: { en: 'Recent Soil Analyses', ta: 'சமீபத்திய மண் பகுப்பாய்வுகள்' },
    recentCropsTitle: { en: 'Recently Selected Crops', ta: 'சமீபத்தில் தேர்ந்தெடுக்கப்பட்ட பயிர்கள்' },
    emptyHistoryPrompt: {
      en: 'No soil test reports analyzed yet. Enter values from your lab report to begin.',
      ta: 'இதுவரை மண் பரிசோதனை அறிக்கைகள் பதிவு செய்யப்படவில்லை. தொடங்க உங்கள் ஆய்வக மதிப்புகளை உள்ளிடவும்.',
    },
    viewAllHistory: { en: 'View Full History', ta: 'முழு வரலாற்றைக் காண்க' },
  },
  analysisForm: {
    pageTitle: { en: 'Soil Nutrient Analysis', ta: 'மண் ஊட்டச்சத்து பகுப்பாய்வு' },
    pageSubtitle: {
      en: 'Primary Data Collection: Manual input from your authorized Soil Testing Laboratory report.',
      ta: 'முதன்மை தரவு சேகரிப்பு: அங்கீகரிக்கப்பட்ட மண் பரிசோதனை ஆய்வக அறிக்கையிலிருந்து மதிப்புகளை உள்ளிடவும்.',
    },
    demoSectionTitle: {
      en: 'Demonstration Sample Presets (For Preview Only)',
      ta: 'செயல்முறை மாதிரி மதிப்புகள் (பயிற்சிக்கு மட்டும்)',
    },
    nitrogenLabel: { en: 'Nitrogen (N)', ta: 'தழைச்சத்து (Nitrogen - N)' },
    phosphorusLabel: { en: 'Phosphorus (P)', ta: 'மணிச்சத்து (Phosphorus - P)' },
    potassiumLabel: { en: 'Potassium (K)', ta: 'சாம்பல்சத்து (Potassium - K)' },
    unitLabel: { en: 'NPK Report Unit', ta: 'மதிப்பு அலகு' },
    pMethodLabel: { en: 'Phosphorus Testing Method', ta: 'மணிச்சத்து பரிசோதனை முறை' },
    soilTypeLabel: { en: 'Soil Type', ta: 'மண் வகை' },
    cropLabel: { en: 'Cultivated Crop', ta: 'சாகுபடி செய்யும் பயிர்' },
    landAreaLabel: { en: 'Cultivated Land Area', ta: 'சாகுபடி நில அளவு' },
    areaUnitLabel: { en: 'Area Unit', ta: 'நில அளவு அலகு' },
    labRefLabel: { en: 'Lab Report Reference ID (Optional)', ta: 'ஆய்வக அறிக்கை எண் (விருப்பத் தேர்வு)' },
    reportDateLabel: { en: 'Lab Report Date (Optional)', ta: 'அறிக்கை தேதி (விருப்பத் தேர்வு)' },
    analyzeBtn: { en: 'Analyze Soil', ta: 'மண்ணைப் பகுப்பாய்வு செய்' },
    resetBtn: { en: 'Clear Form', ta: 'படிவத்தை அழி' },
    sensorTitle: {
      en: 'Future Enhancement: Digital Soil Sensor Readiness',
      ta: 'எதிர்கால மேம்பாடு: டிஜிட்டல் மண் சென்சார் இணைப்பு',
    },
    sensorStatus: {
      en: 'Not Connected — Manual Laboratory Report Entry Active',
      ta: 'இணைக்கப்படவில்லை — ஆய்வக அறிக்கை உள்ளீடு மட்டுமே செயல்பாட்டில் உள்ளது',
    },
    sensorDesc: {
      en: 'FERTIGUIDE includes an extensible sensor adapter interface for future digital NPK probe hardware. Live sensor readings are not active unless verified hardware is connected.',
      ta: 'எதிர்கால டிஜிட்டல் மண் பரிசோதனை கருவிகளை இணைக்க ஏற்ற வகையில் FERTIGUIDE வடிவமைக்கப்பட்டுள்ளது. தற்போது ஆய்வக அறிக்கை மதிப்புகள் மட்டுமே பயன்படுத்தப்படுகின்றன.',
    },
  },
  units: {
    'kg/ha': { en: 'kg/ha (Standard Soil Health Card)', ta: 'கிலோ/எக்டர் (kg/ha)' },
    ppm: { en: 'ppm (mg/kg)', ta: 'ppm (மில்லிகிராம்/கிலோ)' },
    'mg/100g': { en: 'mg/100g', ta: 'மி.கி / 100 கிராம்' },
    'lbs/acre': { en: 'lbs/acre', ta: 'பவுண்ட்/ஏக்கர்' },
  } satisfies Record<NutrientUnit, { en: string; ta: string }>,
  areaUnits: {
    acre: { en: 'Acres', ta: 'ஏக்கர்' },
    hectare: { en: 'Hectares', ta: 'எக்டர்' },
    cent: { en: 'Cents', ta: 'சென்ட்' },
  } satisfies Record<AreaUnit, { en: string; ta: string }>,
  pMethods: {
    olsen: {
      en: "Olsen's Method (Neutral / Alkaline Soil — Standard TN)",
      ta: 'ஓல்சன் முறை (சாதாரண / கார மண் — தமிழ்நாடு தரநிலை)',
    },
    bray: {
      en: 'Bray & Kurtz No. 1 (Acidic / Lateritic Soil)',
      ta: 'பிரே & குர்ட்ஸ் முறை (அமில மண்)',
    },
  } satisfies Record<PhosphorusMethod, { en: string; ta: string }>,
  soilTypes: {
    clay_loam: { en: 'Clay / Heavy Loam', ta: 'களிமண் / வண்டல் கலந்த மண்' },
    red_sandy_loam: { en: 'Red Sandy Loam', ta: 'செம்மண் (மணல் கலந்த செம்மண்)' },
    black_cotton: { en: 'Black Cotton Soil (Vertisol)', ta: 'கரிசல் மண்' },
    alluvial: { en: 'Alluvial Loam', ta: 'வண்டல் மண்' },
    lateritic: { en: 'Lateritic / Acidic Soil', ta: 'சரளை மண் (அமிலத் தன்மை)' },
  } satisfies Record<SoilType, { en: string; ta: string }>,
  status: {
    LOW: { en: 'LOW (Deficient)', ta: 'குறைவு (LOW)' },
    NORMAL: { en: 'NORMAL (Sufficient)', ta: 'சாதாரண நிலை (NORMAL)' },
    HIGH: { en: 'HIGH (Above Range)', ta: 'அதிகம் (HIGH)' },
  },
  results: {
    title: { en: 'Soil Analysis Results', ta: 'மண் பகுப்பாய்வு முடிவுகள்' },
    provisionalBanner: {
      en: 'Provisional / Demonstration Analysis — Crop-specific validated reference thresholds or hectare RDF are unavailable for this selection. Confirm values with an agricultural officer.',
      ta: 'தற்காலிக / செயல்முறை பகுப்பாய்வு — இந்தப் பயிருக்கு முழுமையாகச் சரிபார்க்கப்பட்ட தரநிலை அளவுகள் இல்லை. வேளாண் அலுவலரிடம் உறுதி செய்யவும்.',
    },
    validatedBanner: {
      en: 'Validated Agricultural Standard Analysis',
      ta: 'அறிவியல் பூர்வமாகச் சரிபார்க்கப்பட்ட வேளாண் தரநிலை பகுப்பாய்வு',
    },
    npkComparisonTitle: {
      en: 'Soil NPK Levels vs Crop Sufficiency Band (kg/ha)',
      ta: 'மண் NPK அளவு மற்றும் பயிர் தேவை ஒப்பீடு (கிலோ/எக்டர்)',
    },
    deficienciesTitle: { en: 'Identified Deficiencies', ta: 'கண்டறியப்பட்ட சத்துக் குறைபாடுகள்' },
    noDeficiencies: {
      en: 'No major NPK deficiencies detected. Maintain balanced organic matter.',
      ta: 'முக்கிய NPK குறைபாடுகள் எதுவும் கண்டறியப்படவில்லை. இயற்கை உரங்களைத் தொடர்ந்து இடவும்.',
    },
    recommendationsTitle: { en: 'Smart Fertilizer Recommendations', ta: 'சிறந்த உரப் பரிந்துரைகள்' },
    dosageTitle: { en: 'Fertilizer Dosage Calculation', ta: 'தேவையான உர அளவு கணக்கீடு' },
    officerConfirmMessage: {
      en: 'Please confirm the fertilizer quantity with a local agricultural officer or soil testing laboratory.',
      ta: 'தயவுசெய்து உர அளவை உங்கள் பகுதி வேளாண் அலுவலர் அல்லது மண் பரிசோதனை ஆய்வகத்தில் உறுதி செய்து கொள்ளவும்.',
    },
    precautionsTitle: { en: 'Crop & Application Precautions', ta: 'பயிர் மற்றும் உரமிடும் முன்னெச்சரிக்கைகள்' },
    mlSectionTitle: {
      en: 'Machine Learning Classifier (Separate from Rule-Based Analysis)',
      ta: 'இயந்திர கற்றல் கணிப்பு (விதி அடிப்படையிலான பகுப்பாய்விலிருந்து தனித்தது)',
    },
    downloadReport: { en: 'Download Report', ta: 'அறிக்கையைப் பதிவிறக்கவும்' },
    printReport: { en: 'Print Report', ta: 'அறிக்கையை அச்சிடு' },
    analyzeAnother: { en: 'Analyze Another Sample', ta: 'மற்றொரு மாதிரியைப் பரிசோதிக்கவும்' },
  },
  library: {
    title: { en: 'Fertilizer Library', ta: 'உரக் களஞ்சியம்' },
    subtitle: {
      en: 'Verified agricultural fertilizer compositions, target deficiencies, benefits, and safe application guidelines.',
      ta: 'சரிபார்க்கப்பட்ட உரங்களின் சத்து அளவுகள், பயன்கள் மற்றும் பாதுகாப்பான பயன்பாட்டு வழிமுறைகள்.',
    },
    searchPlaceholder: {
      en: 'Search by fertilizer name, nutrient (N, P, K, Sulphur), or formula...',
      ta: 'உரத்தின் பெயர் அல்லது சத்து அடிப்படையில் தேடுங்கள்...',
    },
    filters: {
      all: { en: 'All Fertilizers', ta: 'அனைத்து உரங்கள்' },
      nitrogen: { en: 'Nitrogen (N)', ta: 'தழைச்சத்து (N)' },
      phosphorus: { en: 'Phosphorus (P)', ta: 'மணிச்சத்து (P)' },
      potassium: { en: 'Potassium (K)', ta: 'சாம்பல்சத்து (K)' },
      compound: { en: 'Compound NPK', ta: 'கலப்பு உரங்கள்' },
    },
  },
  history: {
    title: { en: 'Analysis History', ta: 'பகுப்பாய்வு வரலாறு' },
    subtitle: {
      en: 'Review, compare, open, and print previously saved soil test analyses.',
      ta: 'முன்பு சேமிக்கப்பட்ட மண் பரிசோதனை முடிவுகளைப் பார்க்கவும், ஒப்பிடவும் மற்றும் அச்சிடவும்.',
    },
    clearAll: { en: 'Clear History', ta: 'வரலாற்றை அழி' },
    confirmClearTitle: { en: 'Clear all saved soil analysis records?', ta: 'சேமிக்கப்பட்ட அனைத்து வரலாற்றையும் அழிக்கவா?' },
    confirmClearDesc: {
      en: 'This action removes all saved records from your browser storage and cannot be undone.',
      ta: 'இந்தச் செயல் உலாவியில் சேமிக்கப்பட்டுள்ள அனைத்து பதிவுகளையும் நிரந்தரமாக நீக்கிவிடும்.',
    },
    confirmDeleteBtn: { en: 'Yes, Clear All', ta: 'ஆம், அனைத்தையும் அழி' },
    cancelBtn: { en: 'Cancel', ta: 'ரத்து செய்' },
    openRecord: { en: 'Open Report', ta: 'அறிக்கையைத் திற' },
    deleteRecord: { en: 'Delete', ta: 'நீக்கு' },
  },
};

export function t(textObj: { en: string; ta: string }, lang: Language): string {
  return textObj[lang] ?? textObj.en;
}
