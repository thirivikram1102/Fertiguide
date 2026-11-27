export type Language = 'en' | 'ta';

export type NavSection =
  | 'dashboard'
  | 'analysis'
  | 'recommendations'
  | 'library'
  | 'history'
  | 'about';

export type NutrientUnit = 'kg/ha' | 'ppm' | 'mg/100g' | 'lbs/acre';

export type AreaUnit = 'hectare' | 'acre' | 'cent';

export type PhosphorusMethod = 'olsen' | 'bray';

export type SoilType =
  | 'clay_loam'
  | 'red_sandy_loam'
  | 'black_cotton'
  | 'alluvial'
  | 'lateritic';

export type NutrientStatus = 'LOW' | 'NORMAL' | 'HIGH';

export type LocalizedText = {
  en: string;
  ta: string;
};

export interface ThresholdRange {
  lowMax: number; // Strictly below this is LOW
  highMin: number; // Strictly above this is HIGH (between lowMax and highMin inclusive is NORMAL)
}

export interface CropProfile {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  validationStatus: 'validated' | 'provisional';
  referenceSource: LocalizedText;
  thresholdsKgHa: {
    nitrogen: ThresholdRange; // Alkaline KMnO4 N (kg/ha)
    phosphorusOlsen: ThresholdRange; // Olsen's P (kg/ha)
    phosphorusBray: ThresholdRange; // Bray No. 1 P (kg/ha)
    potassium: ThresholdRange; // NH4OAc K (kg/ha)
  };
  /**
   * Standard Recommended Dose of Fertilizer (kg/ha of N - P2O5 - K2O)
   * under Medium/Normal soil test conditions.
   * Null when dosage varies heavily by spacing/cultivar or crop is provisional.
   */
  validatedRdfKgHa: {
    n: number;
    p2o5: number;
    k2o: number;
  } | null;
  preferSopOverMop?: boolean;
  isLegume?: boolean;
  applicationSplits: LocalizedText;
  precautions: LocalizedText[];
}

export type FertilizerCategory =
  | 'nitrogen'
  | 'phosphorus'
  | 'potassium'
  | 'compound';

export interface FertilizerInfo {
  id: string;
  name: LocalizedText;
  shortCode: string;
  formula: string; // e.g., "46-0-0"
  category: FertilizerCategory;
  composition: {
    n: number;
    p2o5: number;
    k2o: number;
    s?: number;
    ca?: number;
  };
  nutrientsSupplied: LocalizedText;
  deficienciesAddressed: LocalizedText;
  advantages: LocalizedText;
  precautions: LocalizedText;
  waterSoluble?: boolean;
}

export interface SoilAnalysisInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  unit: NutrientUnit;
  phosphorusMethod: PhosphorusMethod;
  soilType: SoilType;
  cropId: string;
  landArea: number;
  areaUnit: AreaUnit;
  labReference?: string;
  reportDate?: string;
}

export interface NutrientEvaluation {
  nutrient: 'N' | 'P' | 'K';
  rawValue: number;
  normalizedKgHa: number;
  status: NutrientStatus;
  thresholdUsed: ThresholdRange;
  explanation: LocalizedText;
}

export interface FertilizerRecommendationItem {
  fertilizer: FertilizerInfo;
  role: LocalizedText;
  reason: LocalizedText;
  applicationTiming: LocalizedText;
  precautions: LocalizedText;
}

export interface DosageLineItem {
  fertilizerId: string;
  fertilizerName: LocalizedText;
  formula: string;
  quantityKgTotal: number;
  quantityKgPerHa: number;
  nutrientsDeliveredKg: {
    n: number;
    p2o5: number;
    k2o: number;
  };
  applicationMethod: LocalizedText;
  applicationTiming: LocalizedText;
}

export interface DosagePlan {
  isValidatedDosage: boolean;
  landAreaHectares: number;
  displayAreaText: string;
  adjustedTargetNutrientKgHa: {
    n: number;
    p2o5: number;
    k2o: number;
  } | null;
  items: DosageLineItem[];
  confirmationNotice: LocalizedText;
  safetyPrecautions: LocalizedText[];
}

export interface SoilAnalysisResult {
  id: string;
  analyzedAt: string;
  input: SoilAnalysisInput;
  crop: CropProfile;
  isProvisionalAnalysis: boolean;
  unitConversionNote: LocalizedText;
  evaluations: {
    nitrogen: NutrientEvaluation;
    phosphorus: NutrientEvaluation;
    potassium: NutrientEvaluation;
  };
  identifiedDeficiencies: ('N' | 'P' | 'K')[];
  summary: LocalizedText;
  recommendations: FertilizerRecommendationItem[];
  skippedNutrientNotes: LocalizedText[];
  dosagePlan: DosagePlan;
  referenceCitation: LocalizedText;
}

export type MLFertilizerRegime =
  | 'Optimal / Maintenance Only'
  | 'Nitrogen Supplement (Urea)'
  | 'Phosphorus Supplement (SSP)'
  | 'N + P Correction (DAP + Urea)'
  | 'Potassium Supplement (MOP / SOP)'
  | 'N + K Correction (Urea + MOP)'
  | 'P + K Correction (SSP + MOP)'
  | 'Complete NPK Schedule (NPK / DAP + MOP + Urea)';

export interface MLDatasetRow {
  cropId: string;
  nKgHa: number;
  pKgHa: number;
  kKgHa: number;
  label: MLFertilizerRegime;
}

export interface MLModelMetrics {
  algorithmName: string;
  datasetDescription: LocalizedText;
  isDemonstrationDataset: boolean;
  totalSamples: number;
  trainSamples: number;
  testSamples: number;
  numTrees: number;
  holdoutAccuracy: number | null; // Strictly computed from real holdout split, null if dataset < 10
  classCounts: Record<string, number>;
  lastTrainedAt: string;
}

export interface MLPredictionResult {
  predictedRegime: MLFertilizerRegime;
  confidenceShare: number; // Fraction of trees voting for winning class (e.g., 13/15)
  totalTrees: number;
  voteBreakdown: Array<{ label: MLFertilizerRegime; votes: number }>;
  explanation: LocalizedText;
  metrics: MLModelMetrics;
}

export interface AnalysisHistoryRecord {
  id: string;
  analyzedAt: string;
  result: SoilAnalysisResult;
  mlPrediction?: MLPredictionResult;
}

/**
 * Architectural readiness interface for future digital soil NPK sensor hardware.
 * Currently unimplemented — FERTIGUIDE uses Soil Testing Laboratory report inputs.
 */
export interface SensorAdapter {
  readonly adapterId: string;
  readonly isHardwareConnected: boolean;
  connect: () => Promise<boolean>;
  readNPK: () => Promise<{ n: number; p: number; k: number; unit: NutrientUnit } | null>;
}
