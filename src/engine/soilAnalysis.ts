import { getCropById } from '../data/crops';
import { getFertilizerById } from '../data/fertilizers';
import {
  AreaUnit,
  CropProfile,
  DosageLineItem,
  DosagePlan,
  FertilizerRecommendationItem,
  LocalizedText,
  NutrientEvaluation,
  NutrientStatus,
  NutrientUnit,
  PhosphorusMethod,
  SensorAdapter,
  SoilAnalysisInput,
  SoilAnalysisResult,
  ThresholdRange,
} from '../types/zerra';

/**
 * Standard furrow-slice conversion factors (top 15 cm soil layer ≈ 2.24 × 10^6 kg soil/ha):
 * - 1 ppm (mg/kg) ≈ 2.24 kg/ha
 * - 1 mg/100g = 10 ppm ≈ 22.4 kg/ha
 * - 1 lb/acre ≈ 1.12085 kg/ha
 */
export function convertNutrientToKgHa(value: number, unit: NutrientUnit): number {
  switch (unit) {
    case 'kg/ha':
      return value;
    case 'ppm':
      return Number((value * 2.24).toFixed(2));
    case 'mg/100g':
      return Number((value * 22.4).toFixed(2));
    case 'lbs/acre':
      return Number((value * 1.12085).toFixed(2));
  }
}

export function convertAreaToHectares(area: number, unit: AreaUnit): number {
  if (!Number.isFinite(area) || area <= 0) return 0;
  switch (unit) {
    case 'hectare':
      return area;
    case 'acre':
      return area * 0.404686;
    case 'cent':
      return area * 0.00404686;
  }
}

function classifyValue(valueKgHa: number, range: ThresholdRange): NutrientStatus {
  if (valueKgHa < range.lowMax) return 'LOW';
  if (valueKgHa > range.highMin) return 'HIGH';
  return 'NORMAL';
}

function buildNutrientExplanation(
  nutrient: 'N' | 'P' | 'K',
  normalizedKgHa: number,
  status: NutrientStatus,
  range: ThresholdRange,
  crop: CropProfile,
  pMethod: PhosphorusMethod
): LocalizedText {
  const nameEn =
    nutrient === 'N' ? 'Nitrogen (N)' : nutrient === 'P' ? 'Phosphorus (P)' : 'Potassium (K)';
  const nameTa =
    nutrient === 'N'
      ? 'தழைச்சத்து (N)'
      : nutrient === 'P'
      ? 'மணிச்சத்து (P)'
      : 'சாம்பல்சத்து (K)';

  const methodNoteEn =
    nutrient === 'P'
      ? pMethod === 'olsen'
        ? " (Olsen's method)"
        : ' (Bray No. 1 method)'
      : '';
  const methodNoteTa =
    nutrient === 'P'
      ? pMethod === 'olsen'
        ? ' (ஓல்சன் முறை)'
        : ' (பிரே முறை)'
      : '';

  if (status === 'LOW') {
    return {
      en: `${nameEn}${methodNoteEn} is ${normalizedKgHa.toFixed(1)} kg/ha, which is below the ${range.lowMax} kg/ha sufficiency threshold for ${crop.name.en}. Targeted supplementation is needed.`,
      ta: `${nameTa}${methodNoteTa} ${normalizedKgHa.toFixed(1)} கிலோ/எக்டர் ஆகும். இது ${crop.name.ta} பயிருக்கான ${range.lowMax} கிலோ/எக்டர் என்ற குறைந்தபட்ச அளவை விடக் குறைவாக உள்ளது. உரமிடுவது அவசியம்.`,
    };
  }
  if (status === 'HIGH') {
    return {
      en: `${nameEn}${methodNoteEn} is ${normalizedKgHa.toFixed(1)} kg/ha, exceeding the ${range.highMin} kg/ha upper threshold for ${crop.name.en}. Reduce or skip extra ${nutrient} application to prevent nutrient waste or imbalance.`,
      ta: `${nameTa}${methodNoteTa} ${normalizedKgHa.toFixed(1)} கிலோ/எக்டர் ஆகும். இது ${crop.name.ta} பயிருக்கான ${range.highMin} கிலோ/எக்டர் என்ற மேல் எல்லையை விட அதிகமாக உள்ளது. கூடுதல் ${nutrient} உரமிடுவதைக் குறைக்கவும்.`,
    };
  }
  return {
    en: `${nameEn}${methodNoteEn} is ${normalizedKgHa.toFixed(1)} kg/ha, within the sufficient ${range.lowMax}–${range.highMin} kg/ha range for ${crop.name.en}.`,
    ta: `${nameTa}${methodNoteTa} ${normalizedKgHa.toFixed(1)} கிலோ/எக்டர் ஆகும். இது ${crop.name.ta} பயிருக்குத் தேவையான ${range.lowMax}–${range.highMin} கிலோ/எக்டர் என்ற சாதாரண அளவிற்குள் உள்ளது.`,
  };
}

/**
 * Soil Test Interpretation Adjustment Factors (TNAU / ICAR Soil Health Card Practice):
 * - LOW: 125% of crop RDF (+25% correction)
 * - NORMAL: 100% of crop RDF (standard crop requirement)
 * - HIGH: 50% maintenance when crop is heavy feeder, or 0% if clearly excess—here we use 75% maintenance
 *   (or 50% for high-efficiency maintenance) and explicitly note why. Using 75% (-25%) aligns with standard
 *   Indian Soil Health Card general adjustment (+25% for Low, 0% change for Medium, -25% for High).
 */
function getAdjustmentFactor(status: NutrientStatus): number {
  switch (status) {
    case 'LOW':
      return 1.25;
    case 'NORMAL':
      return 1.0;
    case 'HIGH':
      return 0.75;
  }
}

export function runSoilAnalysis(input: SoilAnalysisInput): SoilAnalysisResult {
  const crop = getCropById(input.cropId);
  const nKgHa = convertNutrientToKgHa(input.nitrogen, input.unit);
  const pKgHa = convertNutrientToKgHa(input.phosphorus, input.unit);
  const kKgHa = convertNutrientToKgHa(input.potassium, input.unit);

  const nRange = crop.thresholdsKgHa.nitrogen;
  const pRange =
    input.phosphorusMethod === 'olsen'
      ? crop.thresholdsKgHa.phosphorusOlsen
      : crop.thresholdsKgHa.phosphorusBray;
  const kRange = crop.thresholdsKgHa.potassium;

  const nStatus = classifyValue(nKgHa, nRange);
  const pStatus = classifyValue(pKgHa, pRange);
  const kStatus = classifyValue(kKgHa, kRange);

  const evaluations: {
    nitrogen: NutrientEvaluation;
    phosphorus: NutrientEvaluation;
    potassium: NutrientEvaluation;
  } = {
    nitrogen: {
      nutrient: 'N',
      rawValue: input.nitrogen,
      normalizedKgHa: nKgHa,
      status: nStatus,
      thresholdUsed: nRange,
      explanation: buildNutrientExplanation('N', nKgHa, nStatus, nRange, crop, input.phosphorusMethod),
    },
    phosphorus: {
      nutrient: 'P',
      rawValue: input.phosphorus,
      normalizedKgHa: pKgHa,
      status: pStatus,
      thresholdUsed: pRange,
      explanation: buildNutrientExplanation('P', pKgHa, pStatus, pRange, crop, input.phosphorusMethod),
    },
    potassium: {
      nutrient: 'K',
      rawValue: input.potassium,
      normalizedKgHa: kKgHa,
      status: kStatus,
      thresholdUsed: kRange,
      explanation: buildNutrientExplanation('K', kKgHa, kStatus, kRange, crop, input.phosphorusMethod),
    },
  };

  const identifiedDeficiencies: ('N' | 'P' | 'K')[] = [];
  if (nStatus === 'LOW') identifiedDeficiencies.push('N');
  if (pStatus === 'LOW') identifiedDeficiencies.push('P');
  if (kStatus === 'LOW') identifiedDeficiencies.push('K');

  const unitConversionNote: LocalizedText =
    input.unit === 'kg/ha'
      ? {
          en: 'Values entered directly in kg/ha (no unit conversion required).',
          ta: 'மதிப்புகள் நேரடியாக கிலோ/எக்டர் (kg/ha) அலகில் உள்ளிடப்பட்டுள்ளன.',
        }
      : {
          en: `Entered values in ${input.unit} were converted to standard kg/ha (15 cm plow-layer furrow slice basis) for threshold comparison.`,
          ta: `${input.unit} அலகில் உள்ளிடப்பட்ட மதிப்புகள் ஒப்பீட்டிற்காக கிலோ/எக்டர் (kg/ha) அலகிற்கு மாற்றப்பட்டுள்ளன.`,
        };

  // Smart Fertilizer Recommendation Engine (strict nutrient accounting)
  const recommendations: FertilizerRecommendationItem[] = [];
  const skippedNutrientNotes: LocalizedText[] = [];

  const urea = getFertilizerById('urea')!;
  const dap = getFertilizerById('dap')!;
  const ssp = getFertilizerById('ssp')!;
  const mop = getFertilizerById('mop')!;
  const sop = getFertilizerById('sop')!;
  const npk17 = getFertilizerById('npk_17_17_17')!;
  const npk19 = getFertilizerById('npk_19_19_19')!;
  const npk20 = getFertilizerById('npk_20_20_0_13')!;
  const ammSulphate = getFertilizerById('ammonium_sulphate')!;

  const useSop = Boolean(crop.preferSopOverMop);
  const kFertilizer = useSop ? sop : mop;

  const needN = nStatus === 'LOW';
  const needP = pStatus === 'LOW';
  const needK = kStatus === 'LOW';

  // Case 1: All three deficient
  if (needN && needP && needK) {
    recommendations.push({
      fertilizer: dap,
      role: { en: 'Basal Phosphorus & Starter Nitrogen', ta: 'அடியுரம் — மணிச்சத்து மற்றும் ஆரம்ப தழைச்சத்து' },
      reason: {
        en: 'Both Nitrogen and Phosphorus are LOW. DAP (18-46-0) supplies full basal P₂O₅ along with 18% starter N.',
        ta: 'தழைச்சத்து மற்றும் மணிச்சத்து இரண்டும் குறைவாக உள்ளதால், DAP (18-46-0) அடிப்படை மணிச்சத்துடன் ஆரம்ப தழைச்சத்தையும் வழங்குகிறது.',
      },
      applicationTiming: {
        en: 'Apply 100% of DAP dose as basal before sowing/transplanting.',
        ta: 'பரிந்துரைக்கப்பட்ட DAP முழு அளவையும் நடவுக்கு/விதைப்பிற்கு முன் அடியுரமாக இடவும்.',
      },
      precautions: dap.precautions,
    });
    recommendations.push({
      fertilizer: kFertilizer,
      role: { en: 'Potassium Correction', ta: 'சாம்பல்சத்து நிவர்த்தி' },
      reason: {
        en: useSop
          ? `Potassium is LOW and ${crop.name.en} responds better in quality to chloride-free SOP (0-0-50).`
          : 'Potassium is LOW. MOP (0-0-60) corrects K deficiency economically without adding extra N or P.',
        ta: useSop
          ? `சாம்பல்சத்து குறைவாக உள்ளதாலும் ${crop.name.ta} பயிரின் தரத்தைக் காக்கவும் SOP (0-0-50) பரிந்துரைக்கப்படுகிறது.`
          : 'சாம்பல்சத்து குறைவாக உள்ளதால் MOP (0-0-60) பரிந்துரைக்கப்படுகிறது.',
      },
      applicationTiming: crop.applicationSplits,
      precautions: kFertilizer.precautions,
    });
    recommendations.push({
      fertilizer: urea,
      role: { en: 'Remaining Split Nitrogen Top-Dressing', ta: 'மீதமுள்ள தழைச்சத்து மேலுரம்' },
      reason: {
        en: 'Supplements the remaining Nitrogen requirement after accounting for the 18% N already supplied by DAP.',
        ta: 'DAP மூலம் கிடைக்கும் 18% N தவிர்த்து, மீதமுள்ள தழைச்சத்து தேவையைப் பூர்த்தி செய்ய யூரியா மேலுரமாகப் பரிந்துரைக்கப்படுகிறது.',
      },
      applicationTiming: crop.applicationSplits,
      precautions: urea.precautions,
    });
    recommendations.push({
      fertilizer: npk17,
      role: { en: 'Alternative Single-Bag Basal Compound Option', ta: 'மாற்று சமச்சீர் கலப்பு உர விருப்பம்' },
      reason: {
        en: 'Because N, P, and K are all LOW, NPK 17-17-17 may alternatively be used for uniform basal coverage, supplemented by Urea for top-dressing.',
        ta: 'N, P, K மூன்றும் குறைவாக உள்ளதால், அடியுரத்திற்கு 17-17-17 கலப்பு உரத்தையும் மாற்றாகப் பயன்படுத்தலாம்.',
      },
      applicationTiming: {
        en: 'Incorporate into soil as basal dose before planting; follow up with Urea splits.',
        ta: 'நடவுக்கு முன் அடியுரமாக இட்டு, தொடர்ந்து யூரியா மேலுரம் இடவும்.',
      },
      precautions: npk17.precautions,
    });
  } else {
    // Handle Phosphorus carefully based on Nitrogen status!
    if (needP) {
      if (nStatus === 'HIGH' || crop.isLegume) {
        recommendations.push({
          fertilizer: ssp,
          role: { en: 'Zero-Nitrogen Phosphorus Source', ta: 'தழைச்சத்து இல்லாத மணிச்சத்து உரம்' },
          reason:
            nStatus === 'HIGH'
              ? {
                  en: 'Phosphorus is LOW while Nitrogen is already HIGH. SSP (0-16-0) is selected instead of DAP to supply Phosphorus (+ Sulphur & Calcium) without adding unwanted Nitrogen.',
                  ta: 'தழைச்சத்து ஏற்கனவே அதிகமாகவும், மணிச்சத்து குறைவாகவும் உள்ளதால் DAP தவிர்த்து தழைச்சத்து இல்லாத SSP (0-16-0) பரிந்துரைக்கப்படுகிறது.',
                }
              : {
                  en: `Phosphorus is LOW and ${crop.name.en} is a legume that benefits from Sulphur & Calcium in SSP (0-16-0) without excess N.`,
                  ta: `${crop.name.ta} பயறுவகைப் பயிர் என்பதால் மணிச்சத்துடன் கந்தகம் மற்றும் கால்சியம் தரும் SSP (0-16-0) பரிந்துரைக்கப்படுகிறது.`,
                },
          applicationTiming: {
            en: 'Apply 100% as basal in the root zone before sowing/planting.',
            ta: 'விதைப்பிற்கு/நடவிற்கு முன் 100% அடியுரமாக வேர்ப்பகுதியில் இடவும்.',
          },
          precautions: ssp.precautions,
        });
      } else if (nStatus === 'NORMAL') {
        recommendations.push({
          fertilizer: ssp,
          role: { en: 'Targeted Phosphorus Correction', ta: 'மணிச்சத்து மட்டும் நிவர்த்தி' },
          reason: {
            en: 'Phosphorus is LOW while Nitrogen is already NORMAL. SSP (0-16-0) corrects Phosphorus deficiency cleanly without oversupplying Nitrogen (DAP is reserved for when N is also low).',
            ta: 'தழைச்சத்து சாதாரண நிலையில் உள்ளதால், கூடுதல் N சேர்க்காமல் மணிச்சத்து குறைபாட்டை மட்டும் நீக்க SSP (0-16-0) பரிந்துரைக்கப்படுகிறது.',
          },
          applicationTiming: {
            en: 'Apply 100% as basal before sowing/transplanting.',
            ta: 'நடவுக்கு/விதைப்பிற்கு முன் 100% அடியுரமாக இடவும்.',
          },
          precautions: ssp.precautions,
        });
      } else {
        // Both N and P are LOW, K is Normal or High
        recommendations.push({
          fertilizer: dap,
          role: { en: 'Combined Basal N + P Correction', ta: 'அடியுரம் — N மற்றும் P சத்துக்கள்' },
          reason: {
            en: 'Both Nitrogen and Phosphorus are LOW while Potassium is sufficient. DAP (18-46-0) supplies P₂O₅ and starter N without adding unnecessary Potassium.',
            ta: 'N மற்றும் P இரண்டும் குறைவாகவும், K போதுமான அளவிலும் உள்ளதால் DAP (18-46-0) பரிந்துரைக்கப்படுகிறது.',
          },
          applicationTiming: {
            en: 'Apply DAP as basal dose; do not broadcast over standing crop.',
            ta: 'அடியுரமாக மட்டுமே இடவும்.',
          },
          precautions: dap.precautions,
        });
        recommendations.push({
          fertilizer: npk20,
          role: { en: 'Alternative N+P+S Compound (No Potassium)', ta: 'மாற்று N+P+கந்தகம் கலப்பு உரம்' },
          reason: {
            en: '20-20-0-13 provides balanced N and P plus 13% Sulphur without adding Potassium when soil K is already Normal/High.',
            ta: 'மண்ணில் சாம்பல்சத்து போதுமான அளவு உள்ளதால், K இல்லாத 20-20-0-13 உரத்தையும் மாற்றாகப் பயன்படுத்தலாம்.',
          },
          applicationTiming: {
            en: 'Apply as basal dose before sowing/planting.',
            ta: 'நடவுக்கு முன் அடியுரமாக இடவும்.',
          },
          precautions: npk20.precautions,
        });
      }
    }

    if (needN) {
      const useAmmSulphate = input.soilType === 'black_cotton' || input.soilType === 'alluvial';
      recommendations.push({
        fertilizer: urea,
        role: { en: 'Primary Nitrogen Supplement', ta: 'முதன்மை தழைச்சத்து உரம்' },
        reason: needP
          ? {
              en: 'Nitrogen is LOW. Urea (46-0-0) provides the remaining crop Nitrogen requirement in split doses after basal DAP.',
              ta: 'தழைச்சத்து குறைவாக உள்ளதால், DAP அடியுரத்திற்குப் பிறகு மீதமுள்ள தழைச்சத்தை யூரியா (46-0-0) மூலம் பிரித்து இடவும்.',
            }
          : {
              en: 'Only Nitrogen is deficient (or with K). Urea (46-0-0) delivers concentrated Nitrogen without adding unnecessary Phosphorus.',
              ta: 'தழைச்சத்து குறைவாக உள்ளதால் தேவையற்ற மணிச்சத்து சேர்க்காமல் யூரியா (46-0-0) பரிந்துரைக்கப்படுகிறது.',
            },
        applicationTiming: crop.applicationSplits,
        precautions: urea.precautions,
      });

      if (useAmmSulphate && !needP && crop.id === 'paddy') {
        recommendations.push({
          fertilizer: ammSulphate,
          role: { en: 'Alternative Basal N + Sulphur for Paddy', ta: 'நெல் வயலுக்கான மாற்று N + கந்தக உரம்' },
          reason: {
            en: 'Ammonium Sulphate (20.6-0-0) resists leaching in flooded paddy soils and supplies 24% Sulphur.',
            ta: 'நீர் தேங்கும் நெல் வயல்களில் தழைச்சத்து வீணாவதைத் தடுக்க அம்மோனியம் சல்பேட் சிறந்த மாற்றாகும்.',
          },
          applicationTiming: {
            en: 'Suitable for basal or early nursery/tillering stage.',
            ta: 'நாற்றங்கால் அல்லது ஆரம்ப தூர் கட்டும் பருவத்தில் இடலாம்.',
          },
          precautions: ammSulphate.precautions,
        });
      }
    }

    if (needK) {
      recommendations.push({
        fertilizer: kFertilizer,
        role: { en: 'Potassium Supplement', ta: 'சாம்பல்சத்து உரம்' },
        reason: useSop
          ? {
              en: `Potassium is LOW. SOP (0-0-50) is recommended for ${crop.name.en} to improve produce quality without chloride stress.`,
              ta: `சாம்பல்சத்து குறைவாக உள்ளதால் ${crop.name.ta} பயிரின் தரத்தை மேம்படுத்த SOP (0-0-50) பரிந்துரைக்கப்படுகிறது.`,
            }
          : {
              en: 'Potassium is LOW. MOP (0-0-60) supplies concentrated Potassium without adding Nitrogen or Phosphorus.',
              ta: 'சாம்பல்சத்து குறைவாக உள்ளதால் தேவையற்ற N, P சேர்க்காமல் MOP (0-0-60) பரிந்துரைக்கப்படுகிறது.',
            },
        applicationTiming: crop.applicationSplits,
        precautions: kFertilizer.precautions,
      });
    }
  }

  // Notes on why already-sufficient / high nutrients are NOT blindly supplemented
  if (!needN) {
    skippedNutrientNotes.push(
      nStatus === 'HIGH'
        ? {
            en: 'Nitrogen is HIGH — Avoid heavy Urea or DAP applications; apply only minimal maintenance if advised by a local agronomist.',
            ta: 'தழைச்சத்து அதிகமாக உள்ளது — அதிக அளவு யூரியா அல்லது DAP இடுவதைத் தவிர்க்கவும்.',
          }
        : {
            en: 'Nitrogen is NORMAL — Standard crop maintenance N applies; avoid excess Urea.',
            ta: 'தழைச்சத்து சாதாரண நிலையில் உள்ளது — பரிந்துரைக்கப்பட்ட அளவிற்கு மேல் யூரியா இட வேண்டாம்.',
          }
    );
  }
  if (!needP) {
    skippedNutrientNotes.push(
      pStatus === 'HIGH'
        ? {
            en: 'Phosphorus is HIGH — Skip or reduce basal DAP/SSP; adding excess Phosphorus locks up soil Zinc and Iron.',
            ta: 'மணிச்சத்து அதிகமாக உள்ளது — DAP/SSP அளவைக் குறைக்கவும் அல்லது தவிர்க்கவும்; அதிக மணிச்சத்து துத்தநாகம்/இரும்புச் சத்து உறிஞ்சுதலைத் தடுக்கும்.',
          }
        : {
            en: 'Phosphorus is NORMAL — Sufficient baseline Phosphorus exists; avoid unnecessary DAP.',
            ta: 'மணிச்சத்து சாதாரண நிலையில் உள்ளது — தேவையற்ற DAP இடுவதைத் தவிர்க்கவும்.',
          }
    );
  }
  if (!needK) {
    skippedNutrientNotes.push(
      kStatus === 'HIGH'
        ? {
            en: 'Potassium is HIGH — Skip MOP/SOP application for this season unless specific crop quality maintenance is advised.',
            ta: 'சாம்பல்சத்து அதிகமாக உள்ளது — இந்தப் பருவத்தில் MOP/SOP இடுவதைத் தவிர்க்கலாம்.',
          }
        : {
            en: 'Potassium is NORMAL — Soil K is adequate; avoid compound NPK fertilizers that add surplus Potash unnecessarily.',
            ta: 'சாம்பல்சத்து சாதாரண நிலையில் உள்ளது — தேவையற்ற பொட்டாஷ் சேர்ப்பதைத் தவிர்க்கவும்.',
          }
    );
  }

  // If NO nutrients are LOW (all Normal or High), provide clear maintenance guidance
  if (recommendations.length === 0) {
    if (nStatus === 'NORMAL' && crop.validatedRdfKgHa && !crop.isLegume) {
      recommendations.push({
        fertilizer: urea,
        role: { en: 'Standard Maintenance Nitrogen (Split Dose)', ta: 'சாதாரண பராமரிப்பு தழைச்சத்து' },
        reason: {
          en: 'All NPK levels are at least Normal. Only standard crop-removal maintenance Nitrogen is needed in split doses during active growth.',
          ta: 'அனைத்து NPK சத்துக்களும் போதுமான அளவில் உள்ளன. பயிர் வளர்ச்சிப் பருவத்தில் சாதாரண பராமரிப்பு அளவு யூரியா மட்டும் பிரித்து இடவும்.',
        },
        applicationTiming: crop.applicationSplits,
        precautions: urea.precautions,
      });
    } else {
      recommendations.push({
        fertilizer: npk19,
        role: { en: 'Optional Critical-Stage Foliar Support Only', ta: 'தேவைப்பட்டால் மட்டும் இலைவழி ஊட்டம்' },
        reason: {
          en: 'Soil NPK levels are already Normal or High. Heavy basal chemical fertilizers are not needed; prioritize Farmyard Manure (FYM) / compost and foliar support only if crop stress appears.',
          ta: 'மண்ணில் NPK சத்துக்கள் போதுமான/அதிக அளவில் உள்ளன. அதிக ரசாயன அடியுரங்கள் தேவையில்லை; தொழு உரம் மற்றும் இயற்கை உரங்களுக்கு முன்னுரிமை அளிக்கவும்.',
        },
        applicationTiming: {
          en: 'Apply organic compost (12.5 t/ha) before land preparation; use water-soluble spray only if deficiency symptoms appear mid-season.',
          ta: 'உழவின் போது தொழு உரம் இடவும்; வளர்ச்சியில் குறைபாடு தெரிந்தால் மட்டும் இலைவழித் தெளிப்பு செய்யவும்.',
        },
        precautions: npk19.precautions,
      });
    }
  }

  // Validated Dosage Calculation Module (Section 7)
  const dosagePlan = calculateValidatedDosage(
    crop,
    input.landArea,
    input.areaUnit,
    nStatus,
    pStatus,
    kStatus
  );

  // Overall Summary
  const summary: LocalizedText =
    identifiedDeficiencies.length === 0
      ? {
          en: `Soil nutrient levels for ${crop.name.en} are sufficient (${nStatus} N, ${pStatus} P, ${kStatus} K). Focus on maintenance nutrition and organic matter rather than corrective heavy dosing.`,
          ta: `${crop.name.ta} பயிருக்கு மண்ணில் உள்ள NPK சத்துக்கள் போதுமான/அதிக அளவில் உள்ளன (N: ${nStatus}, P: ${pStatus}, K: ${kStatus}). அதிக அளவு ரசாயன உரங்கள் தவிர்த்து பராமரிப்பு உரமிடலைப் பின்பற்றவும்.`,
        }
      : {
          en: `Identified ${identifiedDeficiencies.join(' & ')} deficiency for ${crop.name.en}. Recommended fertilizers target only the deficient nutrients while avoiding unnecessary excess.`,
          ta: `${crop.name.ta} பயிருக்கு ${identifiedDeficiencies.join(', ')} சத்துக் குறைபாடு கண்டறியப்பட்டுள்ளது. குறைபாடுள்ள சத்துக்களை மட்டும் ஈடுசெய்யும் வகையில் உரங்கள் பரிந்துரைக்கப்பட்டுள்ளன.`,
        };

  return {
    id: `ana_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    analyzedAt: new Date().toISOString(),
    input,
    crop,
    isProvisionalAnalysis: crop.validationStatus === 'provisional',
    unitConversionNote,
    evaluations,
    identifiedDeficiencies,
    summary,
    recommendations,
    skippedNutrientNotes,
    dosagePlan,
    referenceCitation: crop.referenceSource,
  };
}

function calculateValidatedDosage(
  crop: CropProfile,
  landArea: number,
  areaUnit: AreaUnit,
  nStatus: NutrientStatus,
  pStatus: NutrientStatus,
  kStatus: NutrientStatus
): DosagePlan {
  const areaHa = convertAreaToHectares(landArea, areaUnit);
  const displayAreaText = `${landArea > 0 ? landArea : 0} ${areaUnit}(s) (${areaHa.toFixed(3)} ha)`;

  const officerNotice: LocalizedText = {
    en: 'Please confirm the fertilizer quantity with a local agricultural officer or soil testing laboratory.',
    ta: 'தயவுசெய்து உர அளவை உங்கள் பகுதி வேளாண் அலுவலர் அல்லது மண் பரிசோதனை ஆய்வகத்தில் உறுதி செய்து கொள்ளவும்.',
  };

  if (crop.validationStatus !== 'validated' || !crop.validatedRdfKgHa || areaHa <= 0) {
    return {
      isValidatedDosage: false,
      landAreaHectares: areaHa,
      displayAreaText,
      adjustedTargetNutrientKgHa: null,
      items: [],
      confirmationNotice: officerNotice,
      safetyPrecautions: crop.precautions,
    };
  }

  // Soil-test adjusted target nutrients (kg/ha)
  const targetNKgHa =
    nStatus === 'HIGH' && crop.isLegume
      ? 0
      : Number((crop.validatedRdfKgHa.n * getAdjustmentFactor(nStatus)).toFixed(1));
  const targetPKgHa =
    pStatus === 'HIGH'
      ? Number((crop.validatedRdfKgHa.p2o5 * 0.5).toFixed(1)) // avoid Zn lockout when P is high
      : Number((crop.validatedRdfKgHa.p2o5 * getAdjustmentFactor(pStatus)).toFixed(1));
  const targetKKgHa =
    kStatus === 'HIGH'
      ? Number((crop.validatedRdfKgHa.k2o * 0.5).toFixed(1))
      : Number((crop.validatedRdfKgHa.k2o * getAdjustmentFactor(kStatus)).toFixed(1));

  const items: DosageLineItem[] = [];
  const dap = getFertilizerById('dap')!;
  const ssp = getFertilizerById('ssp')!;
  const urea = getFertilizerById('urea')!;
  const mop = getFertilizerById('mop')!;
  const sop = getFertilizerById('sop')!;

  let nitrogenCoveredByP = 0;

  // 1. Phosphorus source selection with strict N accounting
  if (targetPKgHa > 0 && pStatus !== 'HIGH') {
    const useSsp = nStatus === 'HIGH' || nStatus === 'NORMAL' || Boolean(crop.isLegume);
    if (useSsp) {
      const sspPerHa = targetPKgHa / 0.16;
      const sspTotal = sspPerHa * areaHa;
      items.push({
        fertilizerId: ssp.id,
        fertilizerName: ssp.name,
        formula: ssp.formula,
        quantityKgPerHa: Number(sspPerHa.toFixed(1)),
        quantityKgTotal: Number(sspTotal.toFixed(1)),
        nutrientsDeliveredKg: {
          n: 0,
          p2o5: Number((targetPKgHa * areaHa).toFixed(1)),
          k2o: 0,
        },
        applicationMethod: {
          en: 'Basal soil incorporation in root zone',
          ta: 'வேர்ப்பகுதியில் மண்ணுடன் கலந்து அடியுரமாக இடவும்',
        },
        applicationTiming: {
          en: '100% before sowing / transplanting',
          ta: '100% நடவுக்கு / விதைப்பிற்கு முன்',
        },
      });
    } else {
      const dapPerHa = targetPKgHa / 0.46;
      const dapTotal = dapPerHa * areaHa;
      nitrogenCoveredByP = dapPerHa * 0.18;
      items.push({
        fertilizerId: dap.id,
        fertilizerName: dap.name,
        formula: dap.formula,
        quantityKgPerHa: Number(dapPerHa.toFixed(1)),
        quantityKgTotal: Number(dapTotal.toFixed(1)),
        nutrientsDeliveredKg: {
          n: Number((nitrogenCoveredByP * areaHa).toFixed(1)),
          p2o5: Number((targetPKgHa * areaHa).toFixed(1)),
          k2o: 0,
        },
        applicationMethod: {
          en: 'Basal placement away from seeds',
          ta: 'விதைகள் மீது படாமல் அடியுரமாக இடவும்',
        },
        applicationTiming: {
          en: '100% before sowing / transplanting',
          ta: '100% நடவுக்கு / விதைப்பிற்கு முன்',
        },
      });
    }
  }

  // 2. Remaining Nitrogen via Urea
  const remainingNKgHa = Math.max(0, targetNKgHa - nitrogenCoveredByP);
  if (remainingNKgHa > 2 && !(nStatus === 'HIGH' && pStatus !== 'LOW')) {
    const ureaPerHa = remainingNKgHa / 0.46;
    const ureaTotal = ureaPerHa * areaHa;
    items.push({
      fertilizerId: urea.id,
      fertilizerName: urea.name,
      formula: urea.formula,
      quantityKgPerHa: Number(ureaPerHa.toFixed(1)),
      quantityKgTotal: Number(ureaTotal.toFixed(1)),
      nutrientsDeliveredKg: {
        n: Number((remainingNKgHa * areaHa).toFixed(1)),
        p2o5: 0,
        k2o: 0,
      },
      applicationMethod: {
        en: 'Split top-dressing with light irrigation',
        ta: 'பிரித்து மேலுரமாக இட்டு லேசான பாசனம் செய்யவும்',
      },
      applicationTiming: crop.applicationSplits,
    });
  }

  // 3. Potassium via MOP or SOP
  if (targetKKgHa > 0 && kStatus !== 'HIGH') {
    const kFert = crop.preferSopOverMop ? sop : mop;
    const kPct = kFert.composition.k2o / 100;
    const kPerHa = targetKKgHa / kPct;
    const kTotal = kPerHa * areaHa;
    items.push({
      fertilizerId: kFert.id,
      fertilizerName: kFert.name,
      formula: kFert.formula,
      quantityKgPerHa: Number(kPerHa.toFixed(1)),
      quantityKgTotal: Number(kTotal.toFixed(1)),
      nutrientsDeliveredKg: {
        n: 0,
        p2o5: 0,
        k2o: Number((targetKKgHa * areaHa).toFixed(1)),
      },
      applicationMethod: {
        en: 'Basal & panicle/flowering split incorporation',
        ta: 'அடியுரம் மற்றும் பூக்கும் பருவத்தில் பிரித்து இடவும்',
      },
      applicationTiming: crop.applicationSplits,
    });
  }

  return {
    isValidatedDosage: true,
    landAreaHectares: areaHa,
    displayAreaText,
    adjustedTargetNutrientKgHa: {
      n: targetNKgHa,
      p2o5: targetPKgHa,
      k2o: targetKKgHa,
    },
    items,
    confirmationNotice: {
      en: 'Quantities are estimated from TNAU/ICAR recommended crop doses adjusted for your soil test status. Verify local micronutrient needs with your agricultural officer.',
      ta: 'இந்த அளவுகள் TNAU/ICAR பயிர் பரிந்துரைகளின் அடிப்படையில் கணக்கிடப்பட்டுள்ளன. நுண்ணூட்டச்சத்து தேவைகளை வேளாண் அலுவலரிடம் சரிபார்க்கவும்.',
    },
    safetyPrecautions: crop.precautions,
  };
}

/**
 * Future Enhancement: Sensor Adapter Stub.
 * Explicitly reports `isHardwareConnected: false` until actual physical NPK hardware is paired.
 */
export const FutureDigitalSensorAdapter: SensorAdapter = {
  adapterId: 'fertiguide-npk-serial-stub',
  isHardwareConnected: false,
  async connect() {
    return false;
  },
  async readNPK() {
    return null;
  },
};
