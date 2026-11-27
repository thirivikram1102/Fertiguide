import { CROP_PROFILES } from '../data/crops';
import { MLDatasetRow, MLFertilizerRegime } from '../types/zerra';

/**
 * Curated Reference Dataset derived deterministically from TNAU Crop Production Guide
 * and ICAR-IISS Soil Fertility Thresholds (kg/ha, Olsen's P basis).
 *
 * IMPORTANT: This is a structured agricultural reference dataset built from published
 * agronomic threshold tables—NOT raw field-trial measurements. The ML module labels
 * itself transparently as a Demonstration Reference Classifier unless the user uploads
 * an empirical field-trial CSV dataset.
 */
function deriveRegimeLabel(nLow: boolean, pLow: boolean, kLow: boolean): MLFertilizerRegime {
  if (!nLow && !pLow && !kLow) return 'Optimal / Maintenance Only';
  if (nLow && !pLow && !kLow) return 'Nitrogen Supplement (Urea)';
  if (!nLow && pLow && !kLow) return 'Phosphorus Supplement (SSP)';
  if (nLow && pLow && !kLow) return 'N + P Correction (DAP + Urea)';
  if (!nLow && !pLow && kLow) return 'Potassium Supplement (MOP / SOP)';
  if (nLow && !pLow && kLow) return 'N + K Correction (Urea + MOP)';
  if (!nLow && pLow && kLow) return 'P + K Correction (SSP + MOP)';
  return 'Complete NPK Schedule (NPK / DAP + MOP + Urea)';
}

function buildReferenceDataset(): MLDatasetRow[] {
  const rows: MLDatasetRow[] = [];

  for (const crop of CROP_PROFILES) {
    if (crop.id === 'other') continue;

    const nL = crop.thresholdsKgHa.nitrogen.lowMax;
    const nH = crop.thresholdsKgHa.nitrogen.highMin;
    const pL = crop.thresholdsKgHa.phosphorusOlsen.lowMax;
    const pH = crop.thresholdsKgHa.phosphorusOlsen.highMin;
    const kL = crop.thresholdsKgHa.potassium.lowMax;
    const kH = crop.thresholdsKgHa.potassium.highMin;

    // Representative sample points spanning Low, Normal, and High regimes per crop
    const nSamples = [
      Math.round(nL * 0.55),
      Math.round(nL * 0.85),
      Math.round((nL + nH) * 0.5),
      Math.round(nH * 1.15),
    ];
    const pSamples = [
      Number((pL * 0.5).toFixed(1)),
      Number((pL * 0.85).toFixed(1)),
      Number(((pL + pH) * 0.5).toFixed(1)),
      Number((pH * 1.25).toFixed(1)),
    ];
    const kSamples = [
      Math.round(kL * 0.55),
      Math.round(kL * 0.85),
      Math.round((kL + kH) * 0.5),
      Math.round(kH * 1.2),
    ];

    // Sample systematically across the 8 deficiency combinations (2 replicates each -> 16 rows per crop)
    const combinations: Array<[number, number, number]> = [
      [0, 0, 0], [1, 1, 1], // N, P, K all low
      [0, 2, 2], [1, 3, 2], // N low only
      [2, 0, 2], [3, 1, 3], // P low only
      [2, 2, 0], [3, 2, 1], // K low only
      [0, 0, 2], [1, 1, 3], // N + P low
      [0, 2, 0], [1, 3, 1], // N + K low
      [2, 0, 0], [3, 1, 1], // P + K low
      [2, 2, 2], [3, 3, 3], // Optimal / High
    ];

    for (const [ni, pi, ki] of combinations) {
      const nVal = nSamples[ni];
      const pVal = pSamples[pi];
      const kVal = kSamples[ki];
      const label = deriveRegimeLabel(nVal < nL, pVal < pL, kVal < kL);
      rows.push({
        cropId: crop.id,
        nKgHa: nVal,
        pKgHa: pVal,
        kKgHa: kVal,
        label,
      });
    }
  }

  return rows;
}

export const REFERENCE_ML_DATASET: MLDatasetRow[] = buildReferenceDataset();
