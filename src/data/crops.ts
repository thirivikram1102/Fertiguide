import { CropProfile } from '../types/zerra';

/**
 * Crop-specific soil nutrient thresholds (kg/ha) and Recommended Dose of Fertilizers (RDF)
 * sourced from:
 * - Tamil Nadu Agricultural University (TNAU) Crop Production Guide (Agriculture & Horticulture)
 * - ICAR-Indian Institute of Soil Science (IISS) & Soil Health Card Fertility Rating Standards
 *
 * Note on Phosphorus methods:
 * - Olsen's P (0.5M NaHCO3, pH 8.5): Standard for neutral/alkaline soils in Tamil Nadu (<11 Low, 11-22 Med, >22 High kg/ha)
 * - Bray & Kurtz No. 1 (NH4F + HCl): Standard for acidic/lateritic soils (<14 Low, 14-34 Med, >34 High kg/ha)
 */
export const CROP_PROFILES: CropProfile[] = [
  {
    id: 'paddy',
    name: { en: 'Paddy (Rice)', ta: 'நெல்' },
    category: { en: 'Cereal · Irrigated Medium Duration', ta: 'தானியம் · பாசன நடுத்தர காலம்' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Crop Production Guide (Agriculture) — Irrigated Medium/Long Duration Paddy (RDF 150:50:50 kg/ha)',
      ta: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழக (TNAU) பயிர் சாகுபடி வழிகாட்டி — பாசன நெல் (150:50:50 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 450 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 118, highMin: 280 },
    },
    validatedRdfKgHa: { n: 150, p2o5: 50, k2o: 50 },
    applicationSplits: {
      en: 'Apply 100% P₂O₅, 50% K₂O, and 25% N as basal before transplanting. Apply remaining N in 3 equal splits (active tillering, panicle initiation, heading) and remaining 50% K₂O at panicle initiation.',
      ta: '100% மணிச்சத்து (P₂O₅), 50% சாம்பல்சத்து (K₂O), மற்றும் 25% தழைச்சத்து (N) நடவுக்கு முன் அடியுரமாக இடவும். மீதமுள்ள தழைச்சத்தை 3 சமபங்குகளாகவும் (தூர் கட்டும் பருவம், கதிர் உருவாகும் பருவம், பூக்கும் பருவம்), மீதமுள்ள 50% K₂O-ஐ கதிர் உருவாகும் பருவத்திலும் இடவும்.',
    },
    precautions: [
      {
        en: 'Drain standing water briefly before Urea top-dressing and re-irrigate after 24 hours to minimize ammonia volatilization.',
        ta: 'யூரியா மேலுரம் இடும் முன் வயலில் தேங்கியுள்ள நீரை வடித்துவிட்டு, உரமிட்ட 24 மணி நேரத்திற்குப் பின் மீண்டும் நீர் பாய்ச்சவும்.',
      },
      {
        en: 'Apply Zinc Sulphate (25 kg/ha) as basal if soil Zn deficiency is reported alongside NPK.',
        ta: 'மண் பரிசோதனையில் துத்தநாகக் குறைபாடு இருந்தால் எக்டருக்கு 25 கிலோ ஜிங்க் சல்பேட் அடியுரமாக இடவும்.',
      },
    ],
  },
  {
    id: 'maize',
    name: { en: 'Maize (Hybrid)', ta: 'மக்காச்சோளம் (வீரிய ஒட்டு)' },
    category: { en: 'Cereal · Irrigated Hybrid', ta: 'தானியம் · பாசன வீரிய ஒட்டு' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Crop Production Guide — Irrigated Hybrid Maize (RDF 250:75:75 kg/ha)',
      ta: 'TNAU பயிர் சாகுபடி வழிகாட்டி — பாசன வீரிய ஒட்டு மக்காச்சோளம் (250:75:75 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 300, highMin: 500 },
      phosphorusOlsen: { lowMax: 12, highMin: 24 },
      phosphorusBray: { lowMax: 15, highMin: 35 },
      potassium: { lowMax: 140, highMin: 280 },
    },
    validatedRdfKgHa: { n: 250, p2o5: 75, k2o: 75 },
    applicationSplits: {
      en: 'Apply 25% N, 100% P₂O₅, and 50% K₂O as basal along furrows. Top-dress 50% N at 25 days after sowing (DAS) and remaining 25% N + 50% K₂O at 45 DAS.',
      ta: 'விதைப்பின் போது 25% N, 100% P₂O₅, மற்றும் 50% K₂O-ஐ அடியுரமாக இடவும். விதைத்த 25-ஆம் நாளில் 50% N-உம், 45-ஆம் நாளில் மீதமுள்ள 25% N + 50% K₂O-உம் மேலுரமாக இடவும்.',
    },
    precautions: [
      {
        en: 'Do not place Urea or MOP in direct contact with maize seeds during furrow application.',
        ta: 'விதைக்கும் போது யூரியா அல்லது பொட்டாஷ் உரங்கள் நேரடியாக விதைகளின் மீது படாமல் பார்த்துக்கொள்ளவும்.',
      },
      {
        en: 'Ensure adequate soil moisture during 25 and 45 DAS top-dressing for effective nutrient uptake.',
        ta: '25 மற்றும் 45-ஆம் நாட்களில் மேலுரம் இடும்போது மண்ணில் போதிய ஈரப்பதம் இருப்பதை உறுதி செய்யவும்.',
      },
    ],
  },
  {
    id: 'groundnut',
    name: { en: 'Groundnut', ta: 'நிலக்கடலை' },
    category: { en: 'Oilseed · Legume (Irrigated)', ta: 'எண்ணெய்வித்து · பயறுவகை (பாசனம்)' },
    validationStatus: 'validated',
    isLegume: true,
    referenceSource: {
      en: 'TNAU Crop Production Guide — Irrigated Groundnut (RDF 25:50:75 kg/ha; lower N due to Rhizobium fixation)',
      ta: 'TNAU பயிர் சாகுபடி வழிகாட்டி — பாசன நிலக்கடலை (25:50:75 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 200, highMin: 350 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 120, highMin: 260 },
    },
    validatedRdfKgHa: { n: 25, p2o5: 50, k2o: 75 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 50% K₂O as basal. Apply remaining 50% N and 50% K₂O at 25–30 DAS along with Gypsum (400 kg/ha) at pegging stage (40–45 DAS) in calcium-deficient soils.',
      ta: '50% N, 100% P₂O₅ மற்றும் 50% K₂O-ஐ அடியுரமாக இடவும். விதைத்த 25–30 நாட்களில் மீதமுள்ள 50% N + 50% K₂O இடவும்; 40–45 நாட்களில் பூக்கும்/விழுது இறங்கும் பருவத்தில் ஜிப்சம் (400 கிலோ/எக்டர்) இட்டு மண் அணைக்கவும்.',
    },
    precautions: [
      {
        en: 'Avoid excessive Nitrogen application; high soil N suppresses root nodulation and reduces pod filling.',
        ta: 'நிலக்கடலைக்கு அதிகப்படியான தழைச்சத்து இடுவதைத் தவிர்க்கவும்; இது வேர் முடிச்சு பாக்டீரியா செயல்பாட்டைக் குறைக்கும்.',
      },
      {
        en: 'Single Super Phosphate (SSP) is preferred for Groundnut as it supplies both Phosphorus and Sulphur/Calcium needed for pod development.',
        ta: 'நிலக்கடலைக்கு SSP உரம் மிகவும் சிறந்தது; இதில் மணிச்சத்துடன் கந்தகம் மற்றும் கால்சியம் சத்துக்களும் கிடைக்கும்.',
      },
    ],
  },
  {
    id: 'sugarcane',
    name: { en: 'Sugarcane', ta: 'கரும்பு' },
    category: { en: 'Commercial · Long Duration', ta: 'பணப்பயிர் · நீண்ட காலப் பயிர்' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Crop Production Guide — Plant Sugarcane (RDF 275:62.5:112.5 kg/ha)',
      ta: 'TNAU பயிர் சாகுபடி வழிகாட்டி — கரும்பு (275:62.5:112.5 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 300, highMin: 520 },
      phosphorusOlsen: { lowMax: 12, highMin: 25 },
      phosphorusBray: { lowMax: 15, highMin: 36 },
      potassium: { lowMax: 140, highMin: 300 },
    },
    validatedRdfKgHa: { n: 275, p2o5: 62.5, k2o: 112.5 },
    applicationSplits: {
      en: 'Apply 100% P₂O₅ as basal in furrows before planting. Apply N and K₂O in 3 equal splits at 30, 60, and 90 days after planting.',
      ta: 'நடவின் போது 100% P₂O₅-ஐ பார்களில் அடியுரமாக இடவும். தழைச்சத்து (N) மற்றும் சாம்பல்சத்து (K₂O) ஆகியவற்றை நடவு செய்த 30, 60 மற்றும் 90-ஆம் நாட்களில் 3 சமபங்குகளாக இடவும்.',
    },
    precautions: [
      {
        en: 'Avoid applying Nitrogen beyond 120 days after planting, as late N reduces sucrose accumulation and juice quality.',
        ta: 'நடவு செய்த 120 நாட்களுக்குப் பிறகு தழைச்சத்து இடுவதைத் தவிர்க்கவும்; இது கரும்பு சாற்றின் சர்க்கரை அளவைக் குறைக்கும்.',
      },
      {
        en: 'Follow fertilizer application with earthing-up and light irrigation.',
        ta: 'உரமிட்டவுடன் மண் அணைத்து லேசான பாசனம் செய்யவும்.',
      },
    ],
  },
  {
    id: 'cotton',
    name: { en: 'Cotton (Irrigated Hybrid)', ta: 'பருத்தி (பாசன வீரிய ஒட்டு)' },
    category: { en: 'Fibre Crop · Irrigated', ta: 'நார்ப் பயிர் · பாசனம்' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Crop Production Guide — Irrigated Hybrid Cotton (RDF 120:60:60 kg/ha)',
      ta: 'TNAU பயிர் சாகுபடி வழிகாட்டி — பாசன வீரிய ஒட்டு பருத்தி (120:60:60 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 450 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 118, highMin: 280 },
    },
    validatedRdfKgHa: { n: 120, p2o5: 60, k2o: 60 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 50% K₂O as basal. Apply remaining 50% N and 50% K₂O in two equal splits at square formation (45 DAS) and boll development (65 DAS).',
      ta: '50% N, 100% P₂O₅ மற்றும் 50% K₂O-ஐ அடியுரமாக இடவும். மீதமுள்ள 50% N மற்றும் 50% K₂O-ஐ சப்பை பிடிக்கும் பருவத்தில் (45-ஆம் நாள்) மற்றும் காய் பிடிக்கும் பருவத்தில் (65-ஆம் நாள்) இடவும்.',
    },
    precautions: [
      {
        en: 'Excessive Nitrogen causes rank vegetative growth, delayed boll opening, and higher sucking-pest incidence.',
        ta: 'அதிக தழைச்சத்து இட்டால் செடி தழை வளர்ச்சி அதிகரித்து, காய் வெடிப்பு தாமதமாகும் மற்றும் சாறு உறிஞ்சும் பூச்சிகள் அதிகமாகும்.',
      },
    ],
  },
  {
    id: 'tomato',
    name: { en: 'Tomato (Open-Field Varieties)', ta: 'தக்காளி (சாதாரண இரகங்கள்)' },
    category: { en: 'Vegetable · Horticultural', ta: 'காய்கறி · தோட்டக்கலைப் பயிர்' },
    validationStatus: 'validated',
    preferSopOverMop: true,
    referenceSource: {
      en: 'TNAU Horticulture Crop Production Guide — Tomato Varieties (RDF 75:100:50 kg/ha; note hybrids require higher split fertigation)',
      ta: 'TNAU தோட்டக்கலை வழிகாட்டி — தக்காளி சாதாரண இரகங்கள் (75:100:50 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 450 },
      phosphorusOlsen: { lowMax: 12, highMin: 25 },
      phosphorusBray: { lowMax: 15, highMin: 36 },
      potassium: { lowMax: 120, highMin: 280 },
    },
    validatedRdfKgHa: { n: 75, p2o5: 100, k2o: 50 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 100% K₂O as basal before transplanting along with 25 t/ha FYM. Top-dress remaining 50% N 30 days after transplanting during earthing-up.',
      ta: 'எக்டருக்கு 25 டன் தொழு உரத்துடன் 50% N, 100% P₂O₅ மற்றும் 100% K₂O-ஐ நடவுக்கு முன் அடியுரமாக இடவும். மீதமுள்ள 50% N-ஐ நடவு செய்த 30-ஆம் நாளில் மண் அணைக்கும்போது இடவும்.',
    },
    precautions: [
      {
        en: 'For F1 hybrids or drip fertigation schedules, verify higher hybrid RDF with your horticultural officer.',
        ta: 'வீரிய ஒட்டு (F1) இரகங்கள் அல்லது சொட்டுநீர் உரப்பாசனத்திற்கு, தோட்டக்கலை அலுவலரிடம் உர அளவை உறுதி செய்யவும்.',
      },
      {
        en: 'Avoid applying concentrated fertilizer right against tender tomato stems.',
        ta: 'இளம் தக்காளித் தண்டுகளின் மீது உரங்கள் நேரடியாகப் படாமல் 5–7 செ.மீ தள்ளி இடவும்.',
      },
    ],
  },
  {
    id: 'chilli',
    name: { en: 'Chilli (Irrigated)', ta: 'மிளகாய் (பாசனம்)' },
    category: { en: 'Spice / Vegetable · Horticultural', ta: 'நறுமணப் பயிர் · தோட்டக்கலை' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Horticulture Crop Production Guide — Irrigated Chilli (RDF 120:60:30 kg/ha)',
      ta: 'TNAU தோட்டக்கலை வழிகாட்டி — பாசன மிளகாய் (120:60:30 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 450 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 118, highMin: 280 },
    },
    validatedRdfKgHa: { n: 120, p2o5: 60, k2o: 30 },
    applicationSplits: {
      en: 'Apply 25% N, 100% P₂O₅, and 100% K₂O as basal. Apply remaining 75% N in 3 equal splits at 30, 60, and 90 days after transplanting.',
      ta: '25% N, 100% P₂O₅ மற்றும் 100% K₂O-ஐ அடியுரமாக இடவும். மீதமுள்ள 75% N-ஐ நடவு செய்த 30, 60 மற்றும் 90-ஆம் நாட்களில் 3 சமபங்குகளாக இடவும்.',
    },
    precautions: [
      {
        en: 'Apply Boron (Borax 10 kg/ha) only if soil test indicates Boron deficiency to prevent flower drop.',
        ta: 'மண்ணில் போரான் குறைபாடு இருந்தால் மட்டுமே பூ உதிர்வதைத் தடுக்க போராக்ஸ் (10 கிலோ/எக்டர்) இடவும்.',
      },
    ],
  },
  {
    id: 'wheat',
    name: { en: 'Wheat (Irrigated Timely Sown)', ta: 'கோதுமை (பாசனம்)' },
    category: { en: 'Cereal · Temperate / Rabi', ta: 'தானியம் · ரபி பருவம்' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'ICAR-IIWBR & National Soil Health Card Standards — Irrigated Wheat (RDF 120:60:40 kg/ha)',
      ta: 'ICAR-IIWBR & தேசிய மண்வள அட்டை தரநிலைகள் — பாசன கோதுமை (120:60:40 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 560 },
      phosphorusOlsen: { lowMax: 10, highMin: 25 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 120, highMin: 280 },
    },
    validatedRdfKgHa: { n: 120, p2o5: 60, k2o: 40 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 100% K₂O at sowing. Top-dress remaining 50% N in two splits at Crown Root Initiation (21 DAS) and late tillering (40–45 DAS).',
      ta: 'விதைப்பின் போது 50% N, 100% P₂O₅ மற்றும் 100% K₂O இடவும். மீதமுள்ள 50% N-ஐ 21-ஆம் நாள் மற்றும் 40–45-ஆம் நாட்களில் மேலுரமாக இடவும்.',
    },
    precautions: [
      {
        en: 'Always apply top-dressed Urea immediately before or right after Crown Root Initiation irrigation.',
        ta: 'மேலுர யூரியாவை முதல் பாசனத்துடன் இணைத்து இடுவது சிறந்தது.',
      },
    ],
  },
  {
    id: 'potato',
    name: { en: 'Potato', ta: 'உருளைக்கிழங்கு' },
    category: { en: 'Tuber Crop · Horticultural', ta: 'கிழங்குப் பயிர் · தோட்டக்கலை' },
    validationStatus: 'validated',
    preferSopOverMop: true,
    referenceSource: {
      en: 'TNAU Nilgiris Horticulture Guide / ICAR-CPRI — Potato (RDF 120:240:120 kg/ha)',
      ta: 'TNAU நீலகிரி தோட்டக்கலை வழிகாட்டி / ICAR-CPRI — உருளைக்கிழங்கு (120:240:120 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 450 },
      phosphorusOlsen: { lowMax: 14, highMin: 28 },
      phosphorusBray: { lowMax: 16, highMin: 36 },
      potassium: { lowMax: 140, highMin: 300 },
    },
    validatedRdfKgHa: { n: 120, p2o5: 240, k2o: 120 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 50% K₂O in bands 5 cm away from seed tubers at planting. Top-dress remaining 50% N and 50% K₂O at earthing-up (30–35 DAS).',
      ta: 'நடவின் போது 50% N, 100% P₂O₅ மற்றும் 50% K₂O-ஐ விதைக் கிழங்குகளில் இருந்து 5 செ.மீ தள்ளி இடவும். மீதமுள்ள 50% N மற்றும் 50% K₂O-ஐ 30–35-ஆம் நாளில் மண் அணைக்கும்போது இடவும்.',
    },
    precautions: [
      {
        en: 'Sulphate of Potash (SOP) is preferred over MOP for Potato to maintain tuber dry-matter and starch quality.',
        ta: 'உருளைக்கிழங்கின் தரத்தைக் காக்க MOP-க்கு பதிலாக SOP (சல்பேட் ஆப் பொட்டாஷ்) உரம் பயன்படுத்துவது சிறந்தது.',
      },
    ],
  },
  {
    id: 'sorghum',
    name: { en: 'Sorghum (Cholam)', ta: 'சோளம் (பாசனம்)' },
    category: { en: 'Cereal / Millet · Irrigated', ta: 'சிறுதானியம் · பாசனம்' },
    validationStatus: 'validated',
    referenceSource: {
      en: 'TNAU Crop Production Guide — Irrigated Sorghum (RDF 90:45:45 kg/ha)',
      ta: 'TNAU பயிர் சாகுபடி வழிகாட்டி — பாசன சோளம் (90:45:45 கிலோ/எக்டர்)',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 260, highMin: 440 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 118, highMin: 280 },
    },
    validatedRdfKgHa: { n: 90, p2o5: 45, k2o: 45 },
    applicationSplits: {
      en: 'Apply 50% N, 100% P₂O₅, and 100% K₂O as basal before sowing. Top-dress remaining 50% N at 25–30 DAS.',
      ta: 'விதைக்கும் முன் 50% N, 100% P₂O₅ மற்றும் 100% K₂O அடியுரமாக இடவும். மீதமுள்ள 50% N-ஐ 25–30-ஆம் நாளில் மேலுரமாக இடவும்.',
    },
    precautions: [
      {
        en: 'Apply fertilizers when soil has adequate moisture; avoid surface broadcasting in dry soil.',
        ta: 'வறண்ட மண்ணில் மேலுரம் தெளிப்பதைத் தவிர்க்கவும்; பாசனத்துடன் உரமிடவும்.',
      },
    ],
  },
  {
    id: 'banana',
    name: { en: 'Banana', ta: 'வாழை' },
    category: { en: 'Fruit Crop · Cultivar & Spacing Dependent', ta: 'பழப்பயிர் · இரகம் & இடைவெளி சார்ந்தது' },
    validationStatus: 'provisional',
    referenceSource: {
      en: 'Provisional / Demonstration Analysis — TNAU CPG specifies per-plant doses (e.g. 110:35:330 g/plant) depending on cultivar & plant spacing',
      ta: 'தற்காலிக / செயல்முறை பகுப்பாய்வு — வாழை உர அளவு இரகம் மற்றும் நடவு இடைவெளியைப் பொறுத்து மாறுபடும்',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 480 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 140, highMin: 300 },
    },
    validatedRdfKgHa: null,
    applicationSplits: {
      en: 'TNAU recommends split per-plant application at 3rd, 5th, and 7th month after planting for N and K₂O, with P₂O₅ applied at 3rd month. Exact kg/ha depends on plant population.',
      ta: 'வாழைக்கு நடவு செய்த 3, 5 மற்றும் 7-ஆம் மாதங்களில் செடி வாரியாக பிரித்து உரமிட வேண்டும். சரியான மொத்த அளவு செடிகளின் எண்ணிக்கையைப் பொறுத்தது.',
    },
    precautions: [
      {
        en: 'Confirm exact per-plant dosage for your cultivar (Poovan, Robusta, Nendran, Grand Naine) and spacing with your local horticultural officer.',
        ta: 'உங்கள் வாழை இரகம் (பூவன், ரொபஸ்டா, நேந்திரன்) மற்றும் நடவு இடைவெளிக்கு ஏற்ப சரியான அளவை வேளாண் அலுவலரிடம் உறுதி செய்யவும்.',
      },
    ],
  },
  {
    id: 'other',
    name: { en: 'Other Crop (General Soil Standard)', ta: 'பிற பயிர் (பொது மண் தரநிலை)' },
    category: { en: 'General Reference · Provisional', ta: 'பொது தரநிலை · தற்காலிகம்' },
    validationStatus: 'provisional',
    referenceSource: {
      en: 'Provisional / Demonstration Analysis — General ICAR Soil Fertility Rating Scale (no crop-specific RDF selected)',
      ta: 'தற்காலிக / செயல்முறை பகுப்பாய்வு — பொதுவான ICAR மண் வளத் தரநிலை',
    },
    thresholdsKgHa: {
      nitrogen: { lowMax: 280, highMin: 560 },
      phosphorusOlsen: { lowMax: 11, highMin: 22 },
      phosphorusBray: { lowMax: 14, highMin: 34 },
      potassium: { lowMax: 118, highMin: 280 },
    },
    validatedRdfKgHa: null,
    applicationSplits: {
      en: 'General guidance: Apply Phosphorus and Potash largely as basal and Nitrogen in 2–3 splits matched to active vegetative growth.',
      ta: 'பொது வழிகாட்டுதல்: மணிச்சத்து மற்றும் சாம்பல்சத்தை அடியுரமாகவும், தழைச்சத்தை 2–3 பிரிவுகளாகவும் இடவும்.',
    },
    precautions: [
      {
        en: 'Crop-specific nutrient targets are not available for unlisted crops. Confirm exact dosages with your local agricultural extension office.',
        ta: 'பட்டியலிடப்படாத பயிர்களுக்கு சரியான உர அளவை அருகிலுள்ள வேளாண் விரிவாக்க மையத்தில் உறுதி செய்யவும்.',
      },
    ],
  },
];

export function getCropById(cropId: string): CropProfile {
  return CROP_PROFILES.find((c) => c.id === cropId) ?? CROP_PROFILES[CROP_PROFILES.length - 1];
}
