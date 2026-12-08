import { useState } from 'react';
import { JOB_SPEC_SUMMARY, VERIFIED_SOURCES, type VerifiedSource } from '../data/auditData';

interface SourcesAndSpecViewProps {
  toddlerMode: boolean;
}

export function SourcesAndSpecView({ toddlerMode }: SourcesAndSpecViewProps) {
  const [kindFilter, setKindFilter] = useState<'ALL' | VerifiedSource['kind']>('ALL');

  const visibleSources =
    kindFilter === 'ALL'
      ? VERIFIED_SOURCES
      : VERIFIED_SOURCES.filter((s) => s.kind === kindFilter);

  return (
    <section aria-labelledby="sources-heading" className="space-y-8">
      <div className="border border-slate-200 bg-white p-6 md:p-8">
        <p className="text-xs font-medium text-slate-500">
          Primary Literature &amp; Official Documentation Only · Zero Unofficial Blogs
        </p>
        <h1
          id="sources-heading"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950"
        >
          {toddlerMode
            ? 'Where We Got Our Smart Answers & How to Share on GitHub, eh!'
            : 'Verified Primary Sources, 104 Job Specification & GitHub Export Guide'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
          {toddlerMode
            ? 'We only read real university science books and official builder manuals—no random rumours! To put this project on GitHub, just download the bundle button at the top and upload it to your own GitHub folder, because I cannot log into your GitHub account for you.'
            : 'Every technical claim in this workbench comes strictly from peer-reviewed top-tier conference proceedings (CVPR, NeurIPS 2023–2025), official framework repositories/issue trackers, and NIST CSF 2.0. Because this workspace has no GitHub repository remote or credentials, use the Export Bundle action to download the verified Python code and NIST JSON manifest for pushing to your GitHub repository.'}
        </p>

        <div className="mt-6 border-t border-slate-200 pt-6">
          <h2 className="font-display text-sm font-semibold text-slate-950">
            Audited Job Posting Context (104 Job Bank)
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-medium text-slate-500">Employer</dt>
              <dd className="text-slate-900">{JOB_SPEC_SUMMARY.company}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Role</dt>
              <dd className="text-slate-900">{JOB_SPEC_SUMMARY.role}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Location</dt>
              <dd className="text-slate-900">{JOB_SPEC_SUMMARY.location}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Compensation &amp; Terms</dt>
              <dd className="text-slate-900">
                {JOB_SPEC_SUMMARY.compensation} · {JOB_SPEC_SUMMARY.schedule}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-slate-950">
            Verified Bibliography ({visibleSources.length})
          </h2>

          <div
            role="group"
            aria-label="Filter primary sources"
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
          >
            {(['ALL', 'Peer-Reviewed Paper', 'Official Repo & Issue', 'NIST Standard'] as const).map(
              (kind) => {
                const active = kindFilter === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setKindFilter(kind)}
                    className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {kind === 'ALL' ? 'All Sources' : kind}
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-2.5 font-semibold">Type</th>
                <th className="px-4 py-2.5 font-semibold">Title &amp; Reference</th>
                <th className="px-4 py-2.5 font-semibold">Venue / Org</th>
                <th className="px-4 py-2.5 font-semibold">Year / Stars</th>
                <th className="px-4 py-2.5 font-semibold">Key Verified Finding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {visibleSources.map((src) => (
                <tr key={src.id} className="align-top hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-700 whitespace-nowrap">
                    {src.kind}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-950">
                    {src.title}
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                    {src.venueOrOrg}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                    {src.yearOrMetric}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-slate-700">
                    {src.keyFinding}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
