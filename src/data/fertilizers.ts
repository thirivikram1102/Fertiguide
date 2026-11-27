import { FertilizerInfo } from '../types/zerra';

export const FERTILIZER_LIBRARY: FertilizerInfo[] = [
  {
    id: 'urea',
    name: { en: 'Urea', ta: 'யூரியா (Urea)' },
    shortCode: 'Urea',
    formula: '46-0-0',
    category: 'nitrogen',
    composition: { n: 46, p2o5: 0, k2o: 0 },
    nutrientsSupplied: {
      en: '46% Nitrogen (N) in amide form',
      ta: '46% தழைச்சத்து (Nitrogen - N)',
    },
    deficienciesAddressed: {
      en: 'Nitrogen (N) deficiency — pale/yellowing older leaves and stunted vegetative growth',
      ta: 'தழைச்சத்து (N) குறைபாடு — பழைய இலைகள் மஞ்சளாதல் மற்றும் வளர்ச்சி குன்றுதல்',
    },
    advantages: {
      en: 'Highest solid Nitrogen concentration (46% N), cost-effective, dissolves quickly in soil moisture, suitable for split top-dressing.',
      ta: 'அதிக அளவு தழைச்சத்து (46% N) கொண்டது, சிக்கனமானது, மண் ஈரத்தில் எளிதில் கரையும், மேலுரமாகப் பிரித்து இட ஏற்றது.',
    },
    precautions: {
      en: 'Do not broadcast onto standing water or dry hot soil; incorporate into soil or irrigate lightly afterward to prevent ammonia gas loss. Avoid over-application.',
      ta: 'தேங்கியுள்ள நீரிலோ அல்லது காய்ந்த வெயில் நேரத்திலோ தெளிக்க வேண்டாம். ஆவியாகி வீணாவதைத் தடுக்க மண்ணில் கலந்து நீர் பாய்ச்சவும்.',
    },
    waterSoluble: true,
  },
  {
    id: 'dap',
    name: { en: 'DAP (Di-Ammonium Phosphate)', ta: 'டி.ஏ.பி (DAP)' },
    shortCode: 'DAP',
    formula: '18-46-0',
    category: 'phosphorus',
    composition: { n: 18, p2o5: 46, k2o: 0 },
    nutrientsSupplied: {
      en: '18% Nitrogen (N) + 46% Phosphorus (P₂O₅)',
      ta: '18% தழைச்சத்து (N) + 46% மணிச்சத்து (P₂O₅)',
    },
    deficienciesAddressed: {
      en: 'Combined Phosphorus (P) and basal Nitrogen (N) deficiency — poor root development and weak early establishment',
      ta: 'மணிச்சத்து (P) மற்றும் ஆரம்ப தழைச்சத்து (N) குறைபாடு — வேர் வளர்ச்சி குறைவு',
    },
    advantages: {
      en: 'Concentrated Phosphorus source that also supplies starter Nitrogen for early root and seedling establishment.',
      ta: 'அதிக மணிச்சத்து கொண்டது; ஆரம்ப வேர் மற்றும் நாற்று வளர்ச்சிக்குத் தேவையான தழைச்சத்தையும் சேர்த்து வழங்குகிறது.',
    },
    precautions: {
      en: 'Apply only as basal dose before sowing/transplanting. Avoid DAP if soil Nitrogen is already High—use SSP instead. Do not place directly touching seeds.',
      ta: 'அடியுரமாக மட்டுமே இடவும். மண்ணில் தழைச்சத்து ஏற்கனவே அதிகமாக இருந்தால் DAP தவிர்த்து SSP இடவும். விதைகள் மீது நேரடியாகப் படக்கூடாது.',
    },
  },
  {
    id: 'ssp',
    name: { en: 'SSP (Single Super Phosphate)', ta: 'எஸ்.எஸ்.பி (SSP - சூப்பர் பாஸ்பேட்)' },
    shortCode: 'SSP',
    formula: '0-16-0',
    category: 'phosphorus',
    composition: { n: 0, p2o5: 16, k2o: 0, s: 11, ca: 19 },
    nutrientsSupplied: {
      en: '16% Phosphorus (P₂O₅) + 11% Sulphur (S) + 19% Calcium (Ca)',
      ta: '16% மணிச்சத்து (P₂O₅) + 11% கந்தகம் (S) + 19% கால்சியம் (Ca)',
    },
    deficienciesAddressed: {
      en: 'Phosphorus (P) deficiency without adding extra Nitrogen; also aids Sulphur & Calcium needs in oilseeds/legumes',
      ta: 'கூடுதல் தழைச்சத்து சேர்க்காமல் மணிச்சத்து (P) குறைபாட்டை நீக்குகிறது; நிலக்கடலை போன்ற எண்ணெய்வித்துக்களுக்குச் சிறந்தது',
    },
    advantages: {
      en: 'Zero Nitrogen (prevents excess N when soil N is Normal/High), supplies vital Sulphur and Calcium for Groundnut, pulses, and root growth.',
      ta: 'தழைச்சத்து இல்லாததால் மண்ணில் N அளவு சரியாக இருக்கும்போது பாதுகாப்பானது; கந்தகம் மற்றும் கால்சியம் சத்துக்களையும் தருகிறது.',
    },
    precautions: {
      en: 'Apply strictly as basal and mix into root-zone soil because Phosphorus is immobile in soil. Do not mix directly with Urea or lime.',
      ta: 'மணிச்சத்து மண்ணில் நகரும் தன்மை குறைவு என்பதால் வேர்ப்பகுதியில் அடியுரமாக மண்ணுடன் கலந்து இடவும். யூரியா அல்லது சுண்ணாம்புடன் கலக்க வேண்டாம்.',
    },
  },
  {
    id: 'mop',
    name: { en: 'MOP (Muriate of Potash)', ta: 'எம்.ஓ.பி / பொட்டாஷ் (MOP)' },
    shortCode: 'MOP',
    formula: '0-0-60',
    category: 'potassium',
    composition: { n: 0, p2o5: 0, k2o: 60 },
    nutrientsSupplied: {
      en: '60% Potassium (K₂O) as Potassium Chloride',
      ta: '60% சாம்பல்சத்து (Potassium - K₂O)',
    },
    deficienciesAddressed: {
      en: 'Potassium (K) deficiency — scorching/browning of leaf margins, weak stems, poor grain filling',
      ta: 'சாம்பல்சத்து (K) குறைபாடு — இலை ஓரங்கள் கருகுதல், தண்டு வலுவிழத்தல், மணி பிடிப்பு குறைதல்',
    },
    advantages: {
      en: 'Most concentrated and economical Potassium fertilizer; improves drought tolerance, disease resistance, and grain weight.',
      ta: 'அதிக சாம்பல்சத்து கொண்ட சிக்கனமான உரம்; வறட்சித் தாங்கும் திறன், நோய் எதிர்ப்பு மற்றும் தானிய எடையை அதிகரிக்கிறது.',
    },
    precautions: {
      en: 'Avoid excessive MOP in saline soils or chloride-sensitive crops (such as Potato or Tobacco); use SOP where chloride sensitivity exists.',
      ta: 'உவர் மண் மற்றும் குளோரைடு உணர்திறன் கொண்ட பயிர்களில் (உருளைக்கிழங்கு) அதிக அளவு தவிர்த்து SOP பயன்படுத்தவும்.',
    },
  },
  {
    id: 'sop',
    name: { en: 'SOP (Sulphate of Potash)', ta: 'எஸ்.ஓ.பி (SOP - சல்பேட் ஆப் பொட்டாஷ்)' },
    shortCode: 'SOP',
    formula: '0-0-50',
    category: 'potassium',
    composition: { n: 0, p2o5: 0, k2o: 50, s: 17 },
    nutrientsSupplied: {
      en: '50% Potassium (K₂O) + 17% Sulphur (S)',
      ta: '50% சாம்பல்சத்து (K₂O) + 17% கந்தகம் (S)',
    },
    deficienciesAddressed: {
      en: 'Potassium (K) deficiency in chloride-sensitive horticulture and tuber crops',
      ta: 'பழம், காய்கறி மற்றும் கிழங்குப் பயிர்களில் சாம்பல்சத்து (K) குறைபாடு',
    },
    advantages: {
      en: 'Virtually chloride-free; improves fruit sweetness, tomato/chilli color, and potato starch quality while supplying Sulphur.',
      ta: 'குளோரைடு இல்லாத உரம்; தக்காளி, மிளகாய் மற்றும் உருளைக்கிழங்கின் தரம் மற்றும் சுவையை மேம்படுத்துகிறது.',
    },
    precautions: {
      en: 'Higher cost per kg of K₂O than MOP; reserve for chloride-sensitive crops, saline soils, or high-value horticultural produce.',
      ta: 'MOP-ஐ விட விலை அதிகம்; உவர் மண் மற்றும் தோட்டக்கலைப் பயிர்களுக்கு முன்னுரிமை அளித்துப் பயன்படுத்தவும்.',
    },
  },
  {
    id: 'npk_17_17_17',
    name: { en: 'NPK 17-17-17 (Balanced Complex)', ta: 'கலப்பு உரம் 17-17-17' },
    shortCode: 'NPK 17-17-17',
    formula: '17-17-17',
    category: 'compound',
    composition: { n: 17, p2o5: 17, k2o: 17 },
    nutrientsSupplied: {
      en: '17% Nitrogen (N) + 17% Phosphorus (P₂O₅) + 17% Potassium (K₂O)',
      ta: '17% தழைச்சத்து + 17% மணிச்சத்து + 17% சாம்பல்சத்து',
    },
    deficienciesAddressed: {
      en: 'Simultaneous N, P, and K deficiency where balanced basal nutrition is required',
      ta: 'N, P மற்றும் K ஆகிய மூன்று சத்துக்களும் ஒரே நேரத்தில் குறைவாக இருக்கும்போது',
    },
    advantages: {
      en: 'Every granule delivers equal N, P₂O₅, and K₂O uniformly across the field, simplifying basal application when all three nutrients are low.',
      ta: 'ஒவ்வொரு மணியிலும் மூன்று சத்துக்களும் சமமாக இருப்பதால் வயல் முழுவதும் சீரான ஊட்டச்சத்து கிடைக்கும்.',
    },
    precautions: {
      en: 'Avoid using balanced NPK complex if any one or two nutrients are already High in the soil report, to prevent nutrient imbalance.',
      ta: 'மண் பரிசோதனையில் ஏதேனும் ஒரு சத்து அதிகமாக இருந்தால் 17-17-17 கலப்பு உரத்தைத் தவிர்த்து தனி உரங்களைத் தேர்ந்தெடுக்கவும்.',
    },
  },
  {
    id: 'npk_20_20_0_13',
    name: { en: 'NPK 20-20-0-13 (Ammonium Phosphate Sulphate)', ta: 'காம்ப்ளக்ஸ் 20-20-0-13' },
    shortCode: '20-20-0-13',
    formula: '20-20-0 + 13S',
    category: 'compound',
    composition: { n: 20, p2o5: 20, k2o: 0, s: 13 },
    nutrientsSupplied: {
      en: '20% Nitrogen (N) + 20% Phosphorus (P₂O₅) + 13% Sulphur (S)',
      ta: '20% தழைச்சத்து + 20% மணிச்சத்து + 13% கந்தகம்',
    },
    deficienciesAddressed: {
      en: 'Combined N and P deficiency in soils where Potassium (K) is already Normal or High',
      ta: 'சாம்பல்சத்து (K) போதுமான அளவு இருந்து, தழை மற்றும் மணிச்சத்து குறைவாக உள்ள மண்ணுக்கு ஏற்றது',
    },
    advantages: {
      en: 'Supplies equal N and P along with Sulphur without adding unnecessary Potassium when soil K is already sufficient.',
      ta: 'தேவையில்லாத சாம்பல்சத்தைச் சேர்க்காமல் N, P மற்றும் கந்தகச் சத்துக்களை வழங்குகிறது.',
    },
    precautions: {
      en: 'Best used as basal or early vegetative dose; supplement with Urea if crop Nitrogen requirement exceeds Phosphorus.',
      ta: 'அடியுரமாக இடவும்; பயிரின் தழைச்சத்து தேவை அதிகமாக இருந்தால் மேலுரமாக யூரியா இடவும்.',
    },
  },
  {
    id: 'npk_19_19_19',
    name: { en: 'NPK 19-19-19 (Water Soluble)', ta: 'நீரில் கரையும் உரம் 19-19-19' },
    shortCode: '19-19-19 WSF',
    formula: '19-19-19',
    category: 'compound',
    composition: { n: 19, p2o5: 19, k2o: 19 },
    nutrientsSupplied: {
      en: '19% Nitrogen (N) + 19% Phosphorus (P₂O₅) + 19% Potassium (K₂O)',
      ta: '19% தழைச்சத்து + 19% மணிச்சத்து + 19% சாம்பல்சத்து (நீரில் கரையும்)',
    },
    deficienciesAddressed: {
      en: 'Balanced N, P, K supply via drip fertigation or mild foliar correction',
      ta: 'சொட்டுநீர் பாசனம் அல்லது இலைவழித் தெளிப்பு மூலம் சமச்சீர் NPK சத்து வழங்க',
    },
    advantages: {
      en: '100% water soluble for drip irrigation (fertigation) and quick foliar uptake during critical flowering or fruiting stages.',
      ta: '100% நீரில் கரையும் தன்மையுடையது; சொட்டுநீர் பாசனம் மற்றும் இலைவழித் தெளிப்புக்கு மிகவும் சிறந்தது.',
    },
    precautions: {
      en: 'Follow strict dilution guidelines for foliar sprays (typically 0.5%–1%) to prevent leaf scorching; do not exceed recommended fertigation concentration.',
      ta: 'இலைவழித் தெளிப்பின் போது இலைகள் கருகாமல் இருக்க சரியான அளவில் (0.5%–1%) நீரில் கரைத்துத் தெளிக்கவும்.',
    },
    waterSoluble: true,
  },
  {
    id: 'ammonium_sulphate',
    name: { en: 'Ammonium Sulphate', ta: 'அம்மோனியம் சல்பேட்' },
    shortCode: 'Amm. Sulphate',
    formula: '20.6-0-0',
    category: 'nitrogen',
    composition: { n: 20.6, p2o5: 0, k2o: 0, s: 24 },
    nutrientsSupplied: {
      en: '20.6% Nitrogen (N) + 24% Sulphur (S)',
      ta: '20.6% தழைச்சத்து (N) + 24% கந்தகம் (S)',
    },
    deficienciesAddressed: {
      en: 'Nitrogen (N) deficiency in alkaline soils or Sulphur-deficient paddy/oilseed fields',
      ta: 'காரத்தன்மை கொண்ட மண் மற்றும் கந்தகக் குறைபாடுள்ள வயல்களில் தழைச்சத்து குறைபாடு',
    },
    advantages: {
      en: 'Ammoniacal N resists leaching in flooded paddy and lowers local rhizosphere pH slightly in alkaline soils while supplying Sulphur.',
      ta: 'நீர் தேங்கும் நெல் வயல்களில் தழைச்சத்து கசிந்து வீணாவதைக் குறைக்கிறது; கார மண்ணுக்கு உகந்தது.',
    },
    precautions: {
      en: 'Avoid continuous heavy use in strongly acidic soils (lateritic) as it has an acid-forming effect.',
      ta: 'அதிக அமிலத்தன்மை கொண்ட மண்ணில் தொடர்ந்து அதிக அளவு பயன்படுத்துவதைத் தவிர்க்கவும்.',
    },
  },
];

export function getFertilizerById(id: string): FertilizerInfo | undefined {
  return FERTILIZER_LIBRARY.find((f) => f.id === id);
}
