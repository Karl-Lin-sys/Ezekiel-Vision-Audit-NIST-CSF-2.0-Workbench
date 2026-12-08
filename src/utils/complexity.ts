export interface PipelineParams {
  imageWidth: number;
  imageHeight: number;
  channels: number;
  batchSize: number;
  numWorkers: number;
  defectRatePercent: number;
  precisionBytes: 2 | 4; // FP16 = 2 bytes, FP32 = 4 bytes
}

export interface PipelineMetrics {
  pixelsPerImage: number;
  inputTensorMB: number;
  estimatedConvOpsMillions: number;
  trivialAllNormalAccuracy: number;
  balancedRecallIfMissed: number;
  expectedDefectsPer1000: number;
  cowRiskLevel: 'Low' | 'Moderate' | 'High';
  nmsBottleneckNote: string;
}

export interface NistControlState {
  id: string;
  implemented: boolean;
}

export function computePipelineMetrics(params: PipelineParams): PipelineMetrics {
  const width = Math.max(32, Math.min(4096, Math.round(params.imageWidth)));
  const height = Math.max(32, Math.min(4096, Math.round(params.imageHeight)));
  const channels = Math.max(1, Math.min(4, Math.round(params.channels)));
  const batchSize = Math.max(1, Math.min(256, Math.round(params.batchSize)));
  const numWorkers = Math.max(0, Math.min(32, Math.round(params.numWorkers)));
  const defectRate = Math.max(0.1, Math.min(50, params.defectRatePercent));

  const pixelsPerImage = width * height;
  const totalElements = batchSize * channels * pixelsPerImage;
  const inputTensorMB = Number(((totalElements * params.precisionBytes) / (1024 * 1024)).toFixed(2));

  // Simplified MAC proxy for a 3x3 conv stem + 32-channel pass: O(B * C_in * C_out * K^2 * H * W)
  const estimatedConvOpsMillions = Number(
    ((batchSize * channels * 32 * 9 * pixelsPerImage) / 1_000_000).toFixed(1)
  );

  // If a naive classifier predicts "normal" for every single sample, accuracy equals 100 - defectRate
  const trivialAllNormalAccuracy = Number((100 - defectRate).toFixed(2));
  const balancedRecallIfMissed = 50.0; // Macro-averaged recall of 2 classes when minority recall = 0%
  const expectedDefectsPer1000 = Math.round((defectRate / 100) * 1000);

  let cowRiskLevel: 'Low' | 'Moderate' | 'High' = 'Low';
  if (numWorkers >= 8) {
    cowRiskLevel = 'High';
  } else if (numWorkers >= 2) {
    cowRiskLevel = 'Moderate';
  }

  const nmsBottleneckNote =
    pixelsPerImage >= 1280 * 1280
      ? 'High-res dense grid: O(N^2) NMS adds tail latency; prefer NMS-free RT-DETR or YOLOv10.'
      : 'Standard resolution: NMS overhead moderate; end-to-end NMS-free heads still prevent threshold drift.';

  return {
    pixelsPerImage,
    inputTensorMB,
    estimatedConvOpsMillions,
    trivialAllNormalAccuracy,
    balancedRecallIfMissed,
    expectedDefectsPer1000,
    cowRiskLevel,
    nmsBottleneckNote,
  };
}

export function calculateNistCompletion(controls: NistControlState[]): {
  completed: number;
  total: number;
  percentage: number;
} {
  const total = controls.length;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }
  const completed = controls.filter((c) => c.implemented).length;
  const percentage = Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function buildExportManifest(
  pythonCode: string,
  controls: Array<{ id: string; fn: string; title: string; implemented: boolean }>
): string {
  const summary = calculateNistCompletion(controls);
  return JSON.stringify(
    {
      project: 'ezekiel-industrial-vision-nist-csf2',
      framework: 'NIST Cybersecurity Framework (CSF) 2.0',
      generatedAt: new Date().toISOString(),
      complianceSummary: summary,
      nistControls: controls,
      referencePythonIncluded: pythonCode.length > 0,
    },
    null,
    2
  );
}
