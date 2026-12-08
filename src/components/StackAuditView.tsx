import { useState } from 'react';
import {
  STACK_AUDIT_ITEMS,
  type StackCategory,
  type StackAuditItem,
} from '../data/auditData';

interface StackAuditViewProps {
  toddlerMode: boolean;
}

const FILTERS: Array<{ id: StackCategory; label: string }> = [
  { id: 'all', label: 'All Criteria' },
  { id: 'vision', label: 'Vision & Models' },
  { id: 'framework', label: 'Frameworks' },
  { id: 'deployment', label: 'Deployment & I/O' },
];

function verdictColorClass(verdict: StackAuditItem['verdict']): string {
  switch (verdict) {
    case 'Aligned':
      return 'text-emerald-700';
    case 'Needs Refinement':
      return 'text-amber-700';
    case 'Over-Scoped':
      return 'text-red-700';
  }
}

export function StackAuditView({ toddlerMode }: StackAuditViewProps) {
  const [filter, setFilter] = useState<StackCategory>('all');

  const visibleItems =
    filter === 'all'
      ? STACK_AUDIT_ITEMS
      : STACK_AUDIT_ITEMS.filter((item) => item.category === filter);

  return (
    <section aria-labelledby="stack-audit-heading" className="space-y-8">
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <p className="text-xs font-medium text-slate-500">
          Peer-Reviewed Stack Audit · CVPR / NeurIPS 2023–2025 &amp; Top GitHub Repositories
        </p>
        <h1
          id="stack-audit-heading"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 md:text-3xl"
        >
          {toddlerMode
            ? 'Is this factory helper job list good or a bit mixed up, eh?'
            : 'Is the Ezekiel Automation AI Software Engineer Tech Stack Wrong?'}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 md:text-base">
          {toddlerMode
            ? 'Some parts are super smart—like using a clean camera lens (OpenCV) to look at parts! Other parts ask one helper to carry five heavy toy boxes at once and use slow old block-counters instead of newer, faster eyes, eh.'
            : 'Objective verdict: The core industrial vision direction (OpenCV + PyTorch/TensorFlow + C++/C# deployment) is sound for optical defect inspection, but requiring simultaneous mastery of five stacks alongside outdated RNNs and anchor-based NMS YOLO introduces severe latency, rare-class collapse, and engineering fragmentation.'}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-slate-500">Aligned Requirements</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 tabular-nums">
              1 / 4
            </p>
            <p className="mt-1 text-xs text-slate-600">
              OpenCV preprocessing + typed API deployment
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Needs Architectural Refinement</p>
            <p className="mt-1 font-mono text-xl font-semibold text-amber-700 tabular-nums">
              2 / 4
            </p>
            <p className="mt-1 text-xs text-slate-600">
              NMS-free detection (RT-DETR / YOLOv10) &amp; anomaly synthesis
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Over-Scoped Hiring Spec</p>
            <p className="mt-1 font-mono text-xl font-semibold text-red-700 tabular-nums">
              1 / 4
            </p>
            <p className="mt-1 text-xs text-slate-600">
              5-language full-stack + dual-framework mandate
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            01. Requirement-by-Requirement Comparison
          </h2>

          <div
            role="group"
            aria-label="Filter stack requirements"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 bg-white">
          {visibleItems.map((item) => (
            <article key={item.id} className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-slate-950">
                  {item.jobRequirement}
                </h3>
                <span className={`text-xs font-semibold ${verdictColorClass(item.verdict)}`}>
                  Verdict: {item.verdict}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {toddlerMode ? item.toddlerCanadian : item.objectiveAssessment}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                <span className="font-semibold text-slate-700">Primary Evidence: </span>
                {item.peerReviewedEvidence}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
