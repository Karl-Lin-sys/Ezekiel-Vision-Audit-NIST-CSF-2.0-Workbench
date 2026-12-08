import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CODE_MODULES, type CodeModule } from '../data/auditData';
import { computePipelineMetrics } from '../utils/complexity';

interface PythonBigOViewProps {
  toddlerMode: boolean;
}

export function PythonBigOView({ toddlerMode }: PythonBigOViewProps) {
  const [selectedId, setSelectedId] = useState<CodeModule['id']>('pytorch');
  const [copied, setCopied] = useState(false);

  // Interactive Complexity & Imbalance Simulator state
  const [resolution, setResolution] = useState<number>(640);
  const [batchSize, setBatchSize] = useState<number>(16);
  const [numWorkers, setNumWorkers] = useState<number>(4);
  const [defectRate, setDefectRate] = useState<number>(0.5);
  const [precisionBytes, setPrecisionBytes] = useState<2 | 4>(4);

  const activeModule =
    CODE_MODULES.find((m) => m.id === selectedId) ?? CODE_MODULES[0];

  const metrics = computePipelineMetrics({
    imageWidth: resolution,
    imageHeight: resolution,
    channels: 3,
    batchSize,
    numWorkers,
    defectRatePercent: defectRate,
    precisionBytes,
  });

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(activeModule.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section aria-labelledby="python-bigo-heading" className="space-y-8">
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <p className="text-xs font-medium text-slate-500">
          Official Docs &amp; Resolved Issue Trackers Only · PyTorch #13246 · OpenCV C++ RAII · tf.data
        </p>
        <h1
          id="python-bigo-heading"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950"
        >
          {toddlerMode
            ? 'Tidy Python Toy-Box Code & How Fast Each Step Runs, eh!'
            : 'Memory-Safe Python Reference Pipeline & Big-O Complexity Analysis'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
          {toddlerMode
            ? 'We keep our photo cards neat in flat trays and always snap the camera lid shut when finished so the computer memory never overflows like a messy bathtub!'
            : 'Written strictly from PyTorch, TensorFlow, and OpenCV official documentation and resolved framework issue trackers. Eliminates Copy-on-Write list bloat, native VideoCapture leaks, and autograd graph retention.'}
        </p>

        <div
          role="tablist"
          aria-label="Framework reference implementations"
          className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
        >
          {CODE_MODULES.map((mod) => {
            const active = mod.id === selectedId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(mod.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {mod.id === 'pytorch'
                  ? 'PyTorch (Issue #13246 Fix)'
                  : mod.id === 'opencv'
                  ? 'OpenCV (C++ RAII Cleanup)'
                  : 'TensorFlow (tf.data AUTOTUNE)'}
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-950">
                {activeModule.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {activeModule.officialDocBasis}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">Leak &amp; Bad-Practice Prevention: </span>
            {activeModule.leakPrevention}
          </p>

          <pre className="overflow-x-auto rounded-md border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{activeModule.code}</code>
          </pre>
        </div>

        <div className="mt-6">
          <h3 className="font-display text-sm font-semibold text-slate-950">
            Per-Function Asymptotic Complexity (Big-O)
          </h3>
          <div className="mt-3 overflow-x-auto border border-slate-200">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="px-4 py-2.5 font-semibold">Function</th>
                  <th className="px-4 py-2.5 font-semibold">Time Complexity</th>
                  <th className="px-4 py-2.5 font-semibold">Space Complexity</th>
                  <th className="px-4 py-2.5 font-semibold">Engineering Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {activeModule.functions.map((fn) => (
                  <tr key={fn.signature} className="align-top hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium text-slate-900">
                      {fn.signature}
                    </td>
                    <td className="px-4 py-3 font-mono text-sky-800 tabular-nums whitespace-nowrap">
                      {fn.timeComplexity}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {fn.spaceComplexity}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-slate-700">
                      {toddlerMode ? fn.toddlerCanadian : fn.explanation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Interactive Big-O & Imbalance Bias Simulator */}
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="font-display text-lg font-semibold text-slate-950">
          02. Interactive Tensor Footprint &amp; Class-Imbalance Paradox Simulator
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {toddlerMode
            ? 'Slide these knobs to see how heavy the photo basket gets and why a lazy grader gets 99% by missing every single broken cookie!'
            : 'Adjust camera resolution, batch size, worker processes, and defect prevalence to inspect O(B·H·W) memory growth and accuracy distortion.'}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          <label className="block text-xs font-medium text-slate-700">
            <span>Resolution (H×W): {resolution}px</span>
            <input
              type="range"
              min={224}
              max={1920}
              step={32}
              value={resolution}
              onChange={(e) => setResolution(Number(e.target.value))}
              className="mt-2 w-full accent-sky-700"
            />
          </label>

          <label className="block text-xs font-medium text-slate-700">
            <span>Batch Size (B): {batchSize}</span>
            <input
              type="range"
              min={1}
              max={64}
              step={1}
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="mt-2 w-full accent-sky-700"
            />
          </label>

          <label className="block text-xs font-medium text-slate-700">
            <span>Workers (W): {numWorkers}</span>
            <input
              type="range"
              min={0}
              max={16}
              step={1}
              value={numWorkers}
              onChange={(e) => setNumWorkers(Number(e.target.value))}
              className="mt-2 w-full accent-sky-700"
            />
          </label>

          <label className="block text-xs font-medium text-slate-700">
            <span>Defect Rate: {defectRate.toFixed(1)}%</span>
            <input
              type="range"
              min={0.1}
              max={20}
              step={0.1}
              value={defectRate}
              onChange={(e) => setDefectRate(Number(e.target.value))}
              className="mt-2 w-full accent-sky-700"
            />
          </label>

          <div className="text-xs font-medium text-slate-700">
            <span>Tensor Precision</span>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setPrecisionBytes(4)}
                className={`flex-1 rounded border px-2 py-1 text-xs font-medium ${
                  precisionBytes === 4
                    ? 'border-sky-700 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                FP32
              </button>
              <button
                type="button"
                onClick={() => setPrecisionBytes(2)}
                className={`flex-1 rounded border px-2 py-1 text-xs font-medium ${
                  precisionBytes === 2
                    ? 'border-sky-700 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                FP16
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">Input Batch Tensor Memory</p>
            <p
              data-testid="metric-tensor-mb"
              className="mt-1 font-mono text-xl font-semibold text-slate-950 tabular-nums"
            >
              {metrics.inputTensorMB.toFixed(2)} MB
            </p>
            <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
              {metrics.estimatedConvOpsMillions}M stem MACs
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Naive &ldquo;All-Normal&rdquo; Accuracy</p>
            <p
              data-testid="metric-trivial-acc"
              className="mt-1 font-mono text-xl font-semibold text-red-700 tabular-nums"
            >
              {metrics.trivialAllNormalAccuracy.toFixed(2)}%
            </p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              Misses {metrics.expectedDefectsPer1000} / 1,000 parts (Recall: 0%)
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Macro Balanced Recall (If Missed)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-amber-700 tabular-nums">
              {metrics.balancedRecallIfMissed.toFixed(1)}%
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Exposes majority-class collapse immediately
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Fork CoW Risk (W = {numWorkers})</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-950">
              {metrics.cowRiskLevel}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Mitigated by np.asarray + spawn
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-600">{metrics.nmsBottleneckNote}</p>
      </div>
    </section>
  );
}
