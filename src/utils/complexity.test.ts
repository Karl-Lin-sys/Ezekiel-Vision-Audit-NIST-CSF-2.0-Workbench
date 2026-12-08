import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePipelineMetrics,
  calculateNistCompletion,
  buildExportManifest,
} from './complexity';

test('computePipelineMetrics calculates tensor size and trivial accuracy paradox', () => {
  const metrics = computePipelineMetrics({
    imageWidth: 640,
    imageHeight: 640,
    channels: 3,
    batchSize: 16,
    numWorkers: 4,
    defectRatePercent: 0.5,
    precisionBytes: 4,
  });

  assert.equal(metrics.pixelsPerImage, 409600);
  // 16 * 3 * 640 * 640 * 4 bytes / (1024*1024) = 75.00 MB
  assert.equal(metrics.inputTensorMB, 75);
  assert.equal(metrics.trivialAllNormalAccuracy, 99.5);
  assert.equal(metrics.balancedRecallIfMissed, 50);
  assert.equal(metrics.expectedDefectsPer1000, 5);
  assert.equal(metrics.cowRiskLevel, 'Moderate');
});

test('computePipelineMetrics flags high CoW risk for >= 8 workers and high-res NMS', () => {
  const metrics = computePipelineMetrics({
    imageWidth: 1920,
    imageHeight: 1080,
    channels: 3,
    batchSize: 4,
    numWorkers: 12,
    defectRatePercent: 2.0,
    precisionBytes: 2,
  });

  assert.equal(metrics.cowRiskLevel, 'High');
  assert.match(metrics.nmsBottleneckNote, /NMS-free/i);
});

test('calculateNistCompletion handles empty and mixed states', () => {
  assert.deepEqual(calculateNistCompletion([]), {
    completed: 0,
    total: 0,
    percentage: 0,
  });

  assert.deepEqual(
    calculateNistCompletion([
      { id: 'GV.OC-01', implemented: true },
      { id: 'ID.AM-01', implemented: false },
      { id: 'PR.DS-01', implemented: true },
    ]),
    {
      completed: 2,
      total: 3,
      percentage: 67,
    }
  );
});

test('buildExportManifest produces valid JSON with summary', () => {
  const raw = buildExportManifest('def inspect(): pass', [
    { id: 'GV.OC-01', fn: 'Govern', title: 'Context & Risk', implemented: true },
  ]);
  const parsed = JSON.parse(raw);
  assert.equal(parsed.framework, 'NIST Cybersecurity Framework (CSF) 2.0');
  assert.equal(parsed.complianceSummary.percentage, 100);
  assert.equal(parsed.referencePythonIncluded, true);
});
