import { AnalysisHistoryRecord, Language } from '../types/zerra';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadSoilAnalysisReport(record: AnalysisHistoryRecord, lang: Language): void {
  const { result, mlPrediction } = record;
  const dateStr = new Date(result.analyzedAt).toLocaleString(lang === 'ta' ? 'ta-IN' : 'en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const statusBadge = (status: 'LOW' | 'NORMAL' | 'HIGH') => {
    const colors =
      status === 'LOW'
        ? 'background:#FEF2F2;color:#B91C1C;border:1px solid #FECACA;'
        : status === 'NORMAL'
        ? 'background:#F0FDF4;color:#15803D;border:1px solid #BBF7D0;'
        : 'background:#FEFCE8;color:#A16207;border:1px solid #FDE68A;';
    return `<span style="display:inline-block;padding:2px 8px;border-radius:4px;font-weight:600;font-size:12px;${colors}">${status}</span>`;
  };

  const dosageRows = result.dosagePlan.isValidatedDosage
    ? result.dosagePlan.items
        .map(
          (item) => `
          <tr>
            <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;"><strong>${escapeHtml(item.fertilizerName[lang])}</strong> (${escapeHtml(item.formula)})</td>
            <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;text-align:right;font-family:monospace;">${item.quantityKgPerHa} kg/ha</td>
            <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;text-align:right;font-family:monospace;"><strong>${item.quantityKgTotal} kg</strong></td>
            <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${escapeHtml(item.applicationMethod[lang])}</td>
          </tr>`
        )
        .join('')
    : '';

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<title>FERTIGUIDE Fertilizer Recommendation Report — ${escapeHtml(result.crop.name[lang])}</title>
<style>
  body { font-family: "Inter", system-ui, -apple-system, sans-serif; color: #1F2937; margin: 32px auto; max-width: 820px; line-height: 1.5; }
  h1, h2, h3 { color: #14532D; margin: 0 0 8px; }
  .header { border-bottom: 2px solid #166534; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
  .section { margin-bottom: 18px; padding: 14px 16px; border: 1px solid #D1D5DB; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 14px; }
  th { text-align: left; background: #F9FAFB; padding: 8px 10px; border-bottom: 1px solid #D1D5DB; color: #14532D; }
  .muted { color: #4B5563; font-size: 13px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <h1 style="font-size:24px;">FERTIGUIDE</h1>
      <div class="muted">Right Nutrients. Right Fertilizer. Better Growth. · Fertilizer Recommendation Report</div>
    </div>
    <div style="text-align:right;" class="muted">
      <div><strong>Analysis Date:</strong> ${escapeHtml(dateStr)}</div>
      ${result.input.labReference ? `<div><strong>Lab Ref:</strong> ${escapeHtml(result.input.labReference)}</div>` : ''}
    </div>
  </div>

  <div class="section">
    <h3>Crop & Soil Test Overview</h3>
    <p><strong>Crop:</strong> ${escapeHtml(result.crop.name[lang])} · <strong>Land Area:</strong> ${escapeHtml(result.dosagePlan.displayAreaText)}</p>
    <p class="muted"><strong>Reference Standard:</strong> ${escapeHtml(result.referenceCitation[lang])}</p>
    ${
      result.isProvisionalAnalysis
        ? '<p style="color:#A16207;font-weight:600;">Note: Provisional / Demonstration Analysis — verify values with a local agricultural officer.</p>'
        : ''
    }
  </div>

  <div class="section">
    <h3>NPK Nutrient Analysis</h3>
    <table>
      <thead>
        <tr>
          <th>Nutrient</th>
          <th>Entered Value</th>
          <th>Normalized (kg/ha)</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">Nitrogen (N)</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${result.input.nitrogen} ${escapeHtml(result.input.unit)}</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${result.evaluations.nitrogen.normalizedKgHa} kg/ha</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${statusBadge(result.evaluations.nitrogen.status)}</td>
        </tr>
        <tr>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">Phosphorus (P)</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${result.input.phosphorus} ${escapeHtml(result.input.unit)}</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${result.evaluations.phosphorus.normalizedKgHa} kg/ha</td>
          <td style="padding:8px 10px;border-bottom:1px solid #E5E7EB;">${statusBadge(result.evaluations.phosphorus.status)}</td>
        </tr>
        <tr>
          <td style="padding:8px 10px;">Potassium (K)</td>
          <td style="padding:8px 10px;">${result.input.potassium} ${escapeHtml(result.input.unit)}</td>
          <td style="padding:8px 10px;">${result.evaluations.potassium.normalizedKgHa} kg/ha</td>
          <td style="padding:8px 10px;">${statusBadge(result.evaluations.potassium.status)}</td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top:12px;"><strong>Identified Deficiencies:</strong> ${
      result.identifiedDeficiencies.length > 0 ? result.identifiedDeficiencies.join(', ') : 'None'
    }</p>
    <p>${escapeHtml(result.summary[lang])}</p>
  </div>

  <div class="section">
    <h3>Recommended Fertilizers</h3>
    ${result.recommendations
      .map(
        (rec) => `
      <div style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #F1F5F9;">
        <div><strong>${escapeHtml(rec.fertilizer.name[lang])}</strong> (${escapeHtml(rec.fertilizer.formula)}) — ${escapeHtml(rec.role[lang])}</div>
        <div class="muted">${escapeHtml(rec.reason[lang])}</div>
        <div style="font-size:13px;margin-top:4px;"><strong>Precaution:</strong> ${escapeHtml(rec.precautions[lang])}</div>
      </div>`
      )
      .join('')}
  </div>

  <div class="section">
    <h3>Fertilizer Dosage Plan</h3>
    ${
      result.dosagePlan.isValidatedDosage && result.dosagePlan.items.length > 0
        ? `<table>
            <thead>
              <tr>
                <th>Fertilizer</th>
                <th style="text-align:right;">Rate (kg/ha)</th>
                <th style="text-align:right;">Total (${escapeHtml(result.dosagePlan.displayAreaText)})</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>${dosageRows}</tbody>
          </table>`
        : `<p><strong>${escapeHtml(result.dosagePlan.confirmationNotice[lang])}</strong></p>`
    }
  </div>

  ${
    mlPrediction
      ? `<div class="section">
          <h3>Machine Learning Classifier (Separate Reference Output)</h3>
          <p><strong>Predicted Regime:</strong> ${escapeHtml(mlPrediction.predictedRegime)}</p>
          <p class="muted">${escapeHtml(mlPrediction.explanation[lang])}</p>
        </div>`
      : ''
  }

  <p class="muted" style="text-align:center;margin-top:24px;">Generated by FERTIGUIDE — Right Nutrients. Right Fertilizer. Better Growth. Always verify local micronutrient and soil pH requirements with an authorized agricultural officer.</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const safeCrop = result.crop.id.replace(/[^a-z0-9_-]/gi, '_');
  link.download = `FERTIGUIDE_Soil_Report_${safeCrop}_${new Date(result.analyzedAt).toISOString().slice(0, 10)}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
