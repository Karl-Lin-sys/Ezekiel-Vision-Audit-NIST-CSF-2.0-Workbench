import { useState } from 'react';
import {
  NIST_CSF_CONTROLS,
  type NistFunctionCode,
} from '../data/auditData';
import { calculateNistCompletion } from '../utils/complexity';

interface NistCsfViewProps {
  toddlerMode: boolean;
  controlStatus: Record<string, boolean>;
  onToggleControl: (id: string) => void;
}

const FUNCTION_FILTERS: Array<{ id: 'ALL' | NistFunctionCode; label: string }> = [
  { id: 'ALL', label: 'All 6 Functions' },
  { id: 'GV', label: 'Govern (GV)' },
  { id: 'ID', label: 'Identify (ID)' },
  { id: 'PR', label: 'Protect (PR)' },
  { id: 'DE', label: 'Detect (DE)' },
  { id: 'RS', label: 'Respond (RS)' },
  { id: 'RC', label: 'Recover (RC)' },
];

export function NistCsfView({
  toddlerMode,
  controlStatus,
  onToggleControl,
}: NistCsfViewProps) {
  const [fnFilter, setFnFilter] = useState<'ALL' | NistFunctionCode>('ALL');

  const controlsArray = NIST_CSF_CONTROLS.map((c) => ({
    id: c.id,
    implemented: Boolean(controlStatus[c.id]),
  }));
  const summary = calculateNistCompletion(controlsArray);

  const visibleControls =
    fnFilter === 'ALL'
      ? NIST_CSF_CONTROLS
      : NIST_CSF_CONTROLS.filter((c) => c.fn === fnFilter);

  return (
    <section aria-labelledby="nist-csf-heading" className="space-y-8">
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <p className="text-xs font-medium text-slate-500">
          NIST Cybersecurity Framework (CSF) 2.0 · Govern · Identify · Protect · Detect · Respond · Recover
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1
              id="nist-csf-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950"
            >
              {toddlerMode
                ? 'Six Safety Helmets for Our Factory Robot, eh!'
                : 'NIST CSF 2.0 Implementation Profile for Industrial Vision AI'}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
              {toddlerMode
                ? 'Every good builder wears a helmet! Check off each of the six safety rules—from making house rules to keeping a backup tower—so nobody can sneak bad photos into our factory camera.'
                : 'Interactive engineering checklist implementing all six NIST CSF 2.0 functions across the training, inference, and factory deployment lifecycle. Toggle controls below to update your exportable JSON compliance manifest.'}
            </p>
          </div>

          <div className="border border-slate-200 bg-slate-50 px-5 py-3 text-right">
            <p className="text-xs text-slate-500">Readiness Coverage</p>
            <p
              data-testid="nist-completion-pct"
              className="font-mono text-2xl font-bold text-slate-950 tabular-nums"
            >
              {summary.completed} / {summary.total} ({summary.percentage}%)
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by NIST CSF 2.0 function"
          className="mt-6 flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
        >
          {FUNCTION_FILTERS.map((f) => {
            const active = fnFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFnFilter(f.id)}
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
        {visibleControls.map((ctrl) => {
          const checked = Boolean(controlStatus[ctrl.id]);
          return (
            <div
              key={ctrl.id}
              className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-900">
                    {ctrl.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{ctrl.fnName}</span>
                  <span aria-hidden="true">·</span>
                  <span className={checked ? 'font-semibold text-emerald-700' : 'font-semibold text-amber-700'}>
                    {checked ? 'Implemented' : 'Pending Verification'}
                  </span>
                </div>
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {ctrl.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">
                  {toddlerMode ? ctrl.toddlerCanadian : ctrl.aiVisionControl}
                </p>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleControl(ctrl.id)}
                  className="h-4 w-4 accent-sky-700"
                />
                <span>{checked ? 'Verified' : 'Mark Ready'}</span>
              </label>
            </div>
          );
        })}
      </div>
    </section>
  );
}
