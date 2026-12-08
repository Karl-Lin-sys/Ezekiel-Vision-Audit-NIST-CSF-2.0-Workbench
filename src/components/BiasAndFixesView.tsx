import { ROOT_CAUSES_AND_FIXES } from '../data/auditData';

interface BiasAndFixesViewProps {
  toddlerMode: boolean;
}

export function BiasAndFixesView({ toddlerMode }: BiasAndFixesViewProps) {
  return (
    <section aria-labelledby="bias-fixes-heading" className="space-y-8">
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <p className="text-xs font-medium text-slate-500">
          Algorithmic Defects · Sampling &amp; Selection Bias · NeurIPS 2023–2025 &amp; CVPR 2024–2025
        </p>
        <h1
          id="bias-fixes-heading"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950"
        >
          {toddlerMode
            ? 'Three Reasons Robot Eyes Get Tricked—and Three Smart Fixes, eh!'
            : 'Root-Cause Analysis & Three Theoretically Grounded Solutions'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
          {toddlerMode
            ? 'Even a clever robot makes silly mistakes if someone lets it peek at test answers, ignores rare bruised apples, or only guesses from sunny kitchen shadows.'
            : 'Industrial vision deployments fail silently when structural architecture flaws, production-batch data leakage, and selection bias inflate offline validation metrics. Below are the three primary failure mechanisms and their peer-reviewed fixes.'}
        </p>
      </div>

      <div className="space-y-6">
        {ROOT_CAUSES_AND_FIXES.map((item, idx) => (
          <article
            key={item.id}
            className="border border-slate-200 bg-white p-6 md:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                0{idx + 1}. {item.defectTitle}
              </h2>
              <span className="text-xs font-medium text-slate-500">
                Peer-Reviewed Mitigation Verified
              </span>
            </div>

            {toddlerMode ? (
              <div className="mt-4 space-y-3">
                <p className="text-base leading-relaxed text-slate-800">
                  {item.toddlerCanadian}
                </p>
                <p className="text-xs text-slate-500">
                  Research Reference: {item.primaryEvidence}
                </p>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold tracking-wide text-red-700">
                    Failure Mechanism &amp; Bias Source
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {item.biasMechanism}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    <span className="font-semibold text-slate-700">Primary Evidence: </span>
                    {item.primaryEvidence}
                  </p>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-4 lg:border-t-0 lg:border-l lg:border-slate-200 lg:pt-0 lg:pl-6">
                  <h3 className="text-xs font-semibold tracking-wide text-emerald-700">
                    {item.solutionTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {item.theoreticalBasis}
                  </p>
                  <p className="rounded border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800">
                    Rule: {item.implementationRule}
                  </p>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
