import { CROP_PROFILES } from '../data/crops';
import { REFERENCE_ML_DATASET } from '../data/mlDataset';
import {
  MLDatasetRow,
  MLFertilizerRegime,
  MLModelMetrics,
  MLPredictionResult,
} from '../types/zerra';

interface FeatureVector {
  nKgHa: number;
  pKgHa: number;
  kKgHa: number;
  cropIndex: number;
}

interface TreeNode {
  isLeaf: boolean;
  prediction?: MLFertilizerRegime;
  featureKey?: keyof FeatureVector;
  threshold?: number;
  left?: TreeNode;
  right?: TreeNode;
}

function getCropIndex(cropId: string): number {
  const idx = CROP_PROFILES.findIndex((c) => c.id === cropId);
  return idx >= 0 ? idx : 0;
}

function toFeatures(row: MLDatasetRow): FeatureVector {
  return {
    nKgHa: row.nKgHa,
    pKgHa: row.pKgHa,
    kKgHa: row.kKgHa,
    cropIndex: getCropIndex(row.cropId),
  };
}

function giniImpurity(labels: MLFertilizerRegime[]): number {
  if (labels.length === 0) return 0;
  const counts: Record<string, number> = {};
  for (const label of labels) {
    counts[label] = (counts[label] || 0) + 1;
  }
  let impurity = 1;
  for (const key in counts) {
    const p = counts[key] / labels.length;
    impurity -= p * p;
  }
  return impurity;
}

function majorityClass(labels: MLFertilizerRegime[]): MLFertilizerRegime {
  const counts: Record<string, number> = {};
  let best = labels[0];
  let bestCount = 0;
  for (const label of labels) {
    counts[label] = (counts[label] || 0) + 1;
    if (counts[label] > bestCount) {
      bestCount = counts[label];
      best = label;
    }
  }
  return best;
}

// Seeded PRNG for reproducible bootstrap sampling & holdout split (no Math.random unpredictability)
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const FEATURE_KEYS: Array<keyof FeatureVector> = ['nKgHa', 'pKgHa', 'kKgHa', 'cropIndex'];

function buildDecisionTree(
  samples: Array<{ x: FeatureVector; y: MLFertilizerRegime }>,
  depth: number,
  maxDepth: number,
  minSamplesSplit: number,
  rng: () => number
): TreeNode {
  const labels = samples.map((s) => s.y);
  const currentGini = giniImpurity(labels);

  if (depth >= maxDepth || samples.length < minSamplesSplit || currentGini === 0) {
    return { isLeaf: true, prediction: majorityClass(labels) };
  }

  // Random Forest feature subsampling (sqrt(4) = 2 or 3 features per split)
  const shuffledFeatures = [...FEATURE_KEYS].sort(() => rng() - 0.5).slice(0, 3);

  let bestGain = 0;
  let bestFeature: keyof FeatureVector | null = null;
  let bestThreshold = 0;
  let bestLeft: typeof samples = [];
  let bestRight: typeof samples = [];

  for (const featureKey of shuffledFeatures) {
    const uniqueVals = Array.from(new Set(samples.map((s) => s.x[featureKey]))).sort(
      (a, b) => a - b
    );
    if (uniqueVals.length < 2) continue;

    for (let i = 0; i < uniqueVals.length - 1; i++) {
      const threshold = (uniqueVals[i] + uniqueVals[i + 1]) / 2;
      const left: typeof samples = [];
      const right: typeof samples = [];

      for (const sample of samples) {
        if (sample.x[featureKey] <= threshold) {
          left.push(sample);
        } else {
          right.push(sample);
        }
      }

      if (left.length === 0 || right.length === 0) continue;

      const weightedGini =
        (left.length / samples.length) * giniImpurity(left.map((s) => s.y)) +
        (right.length / samples.length) * giniImpurity(right.map((s) => s.y));

      const gain = currentGini - weightedGini;
      if (gain > bestGain) {
        bestGain = gain;
        bestFeature = featureKey;
        bestThreshold = threshold;
        bestLeft = left;
        bestRight = right;
      }
    }
  }

  if (!bestFeature || bestGain <= 1e-6) {
    return { isLeaf: true, prediction: majorityClass(labels) };
  }

  return {
    isLeaf: false,
    featureKey: bestFeature,
    threshold: bestThreshold,
    left: buildDecisionTree(bestLeft, depth + 1, maxDepth, minSamplesSplit, rng),
    right: buildDecisionTree(bestRight, depth + 1, maxDepth, minSamplesSplit, rng),
  };
}

function predictTree(node: TreeNode, x: FeatureVector): MLFertilizerRegime {
  if (node.isLeaf || !node.featureKey || node.threshold === undefined) {
    return node.prediction!;
  }
  if (x[node.featureKey] <= node.threshold) {
    return predictTree(node.left!, x);
  }
  return predictTree(node.right!, x);
}

export class RandomForestSoilModel {
  private trees: TreeNode[] = [];
  private metrics: MLModelMetrics;

  constructor(dataset: MLDatasetRow[], isDemoDataset = true, customDescription?: string) {
    this.metrics = this.trainAndEvaluate(dataset, isDemoDataset, customDescription);
  }

  private trainAndEvaluate(
    dataset: MLDatasetRow[],
    isDemoDataset: boolean,
    customDescription?: string
  ): MLModelMetrics {
    const rng = createRng(20261127);
    const numTrees = 15;

    // Deterministic shuffled split (80% train, 20% holdout test)
    const indexed = dataset.map((row, i) => ({ row, sortKey: rng() + i * 0.0001 }));
    indexed.sort((a, b) => a.sortKey - b.sortKey);

    const splitIdx = Math.max(1, Math.floor(indexed.length * 0.8));
    const trainRows = indexed.slice(0, splitIdx).map((d) => d.row);
    const testRows = indexed.slice(splitIdx).map((d) => d.row);

    const trainSamples = trainRows.map((r) => ({ x: toFeatures(r), y: r.label }));

    // Train bootstrap trees on training split to evaluate true holdout accuracy
    const evalTrees: TreeNode[] = [];
    for (let t = 0; t < numTrees; t++) {
      const bootstrap: typeof trainSamples = [];
      for (let i = 0; i < trainSamples.length; i++) {
        const pick = Math.floor(rng() * trainSamples.length);
        bootstrap.push(trainSamples[pick]);
      }
      evalTrees.push(buildDecisionTree(bootstrap, 0, 7, 3, rng));
    }

    let holdoutAccuracy: number | null = null;
    if (testRows.length >= 4) {
      let correct = 0;
      for (const testRow of testRows) {
        const x = toFeatures(testRow);
        const votes = evalTrees.map((tree) => predictTree(tree, x));
        const pred = majorityClass(votes);
        if (pred === testRow.label) correct++;
      }
      holdoutAccuracy = Number(((correct / testRows.length) * 100).toFixed(1));
    }

    // Now train final forest on full dataset for inference
    const fullSamples = dataset.map((r) => ({ x: toFeatures(r), y: r.label }));
    this.trees = [];
    for (let t = 0; t < numTrees; t++) {
      const bootstrap: typeof fullSamples = [];
      for (let i = 0; i < fullSamples.length; i++) {
        const pick = Math.floor(rng() * fullSamples.length);
        bootstrap.push(fullSamples[pick]);
      }
      this.trees.push(buildDecisionTree(bootstrap, 0, 7, 3, rng));
    }

    const classCounts: Record<string, number> = {};
    for (const r of dataset) {
      classCounts[r.label] = (classCounts[r.label] || 0) + 1;
    }

    return {
      algorithmName: 'Random Forest Classifier (CART Gini Ensemble)',
      datasetDescription: isDemoDataset
        ? {
            en: 'Curated TNAU/ICAR Threshold Reference Dataset (Demonstration ML Model — not raw field-trial measurements)',
            ta: 'TNAU/ICAR வரம்புகள் அடிப்படையில் உருவாக்கப்பட்ட செயல்முறை தரவுத் தொகுப்பு (விளக்க மாதிரி)',
          }
        : {
            en: customDescription || 'User-Uploaded CSV Soil Dataset',
            ta: customDescription || 'பயனர் பதிவேற்றிய CSV மண் தரவுத் தொகுப்பு',
          },
      isDemonstrationDataset: isDemoDataset,
      totalSamples: dataset.length,
      trainSamples: trainRows.length,
      testSamples: testRows.length,
      numTrees,
      holdoutAccuracy,
      classCounts,
      lastTrainedAt: new Date().toISOString(),
    };
  }

  public getMetrics(): MLModelMetrics {
    return this.metrics;
  }

  public predict(cropId: string, nKgHa: number, pKgHa: number, kKgHa: number): MLPredictionResult {
    const x: FeatureVector = {
      nKgHa,
      pKgHa,
      kKgHa,
      cropIndex: getCropIndex(cropId),
    };

    const voteCounts: Record<string, number> = {};
    for (const tree of this.trees) {
      const pred = predictTree(tree, x);
      voteCounts[pred] = (voteCounts[pred] || 0) + 1;
    }

    const voteBreakdown = Object.entries(voteCounts)
      .map(([label, votes]) => ({ label: label as MLFertilizerRegime, votes }))
      .sort((a, b) => b.votes - a.votes);

    const winner = voteBreakdown[0];
    const totalTrees = this.trees.length;
    const confidenceShare = winner.votes / totalTrees;

    const cropName = CROP_PROFILES.find((c) => c.id === cropId)?.name ?? {
      en: 'Selected Crop',
      ta: 'தேர்ந்தெடுக்கப்பட்ட பயிர்',
    };

    return {
      predictedRegime: winner.label,
      confidenceShare,
      totalTrees,
      voteBreakdown,
      explanation: {
        en: `${winner.votes} out of ${totalTrees} decision trees in the Random Forest voted for "${winner.label}" based on N=${nKgHa.toFixed(1)}, P=${pKgHa.toFixed(1)}, K=${kKgHa.toFixed(1)} kg/ha and crop profile (${cropName.en}).`,
        ta: `N=${nKgHa.toFixed(1)}, P=${pKgHa.toFixed(1)}, K=${kKgHa.toFixed(1)} கிலோ/எக்டர் மற்றும் ${cropName.ta} பயிரின் அடிப்படையில் ${totalTrees} முடிவு மரங்களில் ${winner.votes} மரங்கள் "${winner.label}" என்ற உர வகையைக் கணித்துள்ளன.`,
      },
      metrics: this.metrics,
    };
  }
}

let activeModel = new RandomForestSoilModel(REFERENCE_ML_DATASET, true);

export function getActiveMLModel(): RandomForestSoilModel {
  return activeModel;
}

export function retrainWithCustomCsv(csvText: string, fileName: string): {
  success: boolean;
  message: string;
  metrics?: MLModelMetrics;
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 12) {
    return {
      success: false,
      message: 'CSV must contain a header row and at least 11 labeled data rows (crop, N, P, K, label).',
    };
  }

  const parsed: MLDatasetRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    if (cols.length < 5) continue;
    const cropId = cols[0].toLowerCase();
    const nKgHa = Number(cols[1]);
    const pKgHa = Number(cols[2]);
    const kKgHa = Number(cols[3]);
    const label = cols[4] as MLFertilizerRegime;
    if (!Number.isFinite(nKgHa) || !Number.isFinite(pKgHa) || !Number.isFinite(kKgHa) || !label) {
      continue;
    }
    parsed.push({ cropId, nKgHa, pKgHa, kKgHa, label });
  }

  if (parsed.length < 10) {
    return {
      success: false,
      message: 'Could not parse at least 10 valid rows. Expected columns: crop,N,P,K,label',
    };
  }

  activeModel = new RandomForestSoilModel(parsed, false, `Custom CSV Dataset: ${fileName}`);
  return {
    success: true,
    message: `Retrained Random Forest on ${parsed.length} rows from ${fileName}.`,
    metrics: activeModel.getMetrics(),
  };
}

export function resetToReferenceMLModel(): MLModelMetrics {
  activeModel = new RandomForestSoilModel(REFERENCE_ML_DATASET, true);
  return activeModel.getMetrics();
}
