import { useEffect, useState } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { StackAuditView } from './components/StackAuditView';
import { PythonBigOView } from './components/PythonBigOView';
import { BiasAndFixesView } from './components/BiasAndFixesView';
import { NistCsfView } from './components/NistCsfView';
import { SourcesAndSpecView } from './components/SourcesAndSpecView';
import { CODE_MODULES, NIST_CSF_CONTROLS } from './data/auditData';
import { buildExportManifest } from './utils/complexity';

const STORAGE_KEY_NIST = 'ezekiel_nist_controls_v1';
const STORAGE_KEY_TODDLER = 'ezekiel_toddler_canadian_v1';

function getInitialNistState(): Record<string, boolean> {
  const defaults: Record<string, boolean> = {};
  for (const ctrl of NIST_CSF_CONTROLS) {
    defaults[ctrl.id] = ctrl.defaultImplemented;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY_NIST);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, boolean>;
      return { ...defaults, ...parsed };
    }
  } catch {
    // Fallback to defaults when storage is unavailable
  }
  return defaults;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('audit');
  const [toddlerMode, setToddlerMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TODDLER) === 'true';
    } catch {
      return false;
    }
  });
  const [controlStatus, setControlStatus] = useState<Record<string, boolean>>(
    getInitialNistState
  );
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NIST, JSON.stringify(controlStatus));
    } catch {
      // Ignore storage write error
    }
  }, [controlStatus]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TODDLER, String(toddlerMode));
    } catch {
      // Ignore storage write error
    }
  }, [toddlerMode]);

  function handleToggleControl(id: string) {
    setControlStatus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function handleDownloadBundle() {
    const combinedPython = CODE_MODULES.map(
      (m) => `# === ${m.name} ===\n# ${m.officialDocBasis}\n${m.code}\n`
    ).join('\n');

    const manifest = buildExportManifest(
      combinedPython,
      NIST_CSF_CONTROLS.map((c) => ({
        id: c.id,
        fn: c.fnName,
        title: c.title,
        implemented: Boolean(controlStatus[c.id]),
      }))
    );

    const bundleText = `${combinedPython}\n\n# === NIST CSF 2.0 COMPLIANCE MANIFEST (JSON) ===\n"""\n${manifest}\n"""\n`;
    const blob = new Blob([bundleText], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ezekiel_vision_nist_csf2_bundle.py';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(
      'Downloaded ezekiel_vision_nist_csf2_bundle.py (Python reference + NIST CSF 2.0 manifest).'
    );
    setTimeout(() => setExportNotice(null), 4000);
  }

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onDownloadBundle={handleDownloadBundle}
      />

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Workspace Toolbar (Mode Switch + Export Confirmation) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="text-xs text-slate-600">
            <span>Workspace: Industrial Vision AI Engineering Audit</span>
            <span className="mx-2 text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-slate-900">
              {toddlerMode
                ? 'Canadian Toddler Mode (Plain English, eh!)'
                : 'Peer-Reviewed Technical Mode'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Explanation reading level"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => setToddlerMode(false)}
                className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  !toddlerMode
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Technical Papers
              </button>
              <button
                type="button"
                onClick={() => setToddlerMode(true)}
                className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  toddlerMode
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Toddler Canadian Mode
              </button>
            </div>
          </div>
        </div>

        {exportNotice && (
          <div
            role="status"
            className="mb-6 rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900"
          >
            {exportNotice}
          </div>
        )}

        {activeTab === 'audit' && <StackAuditView toddlerMode={toddlerMode} />}
        {activeTab === 'python' && <PythonBigOView toddlerMode={toddlerMode} />}
        {activeTab === 'bias' && <BiasAndFixesView toddlerMode={toddlerMode} />}
        {activeTab === 'nist' && (
          <NistCsfView
            toddlerMode={toddlerMode}
            controlStatus={controlStatus}
            onToggleControl={handleToggleControl}
          />
        )}
        {activeTab === 'sources' && <SourcesAndSpecView toddlerMode={toddlerMode} />}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-slate-500">
          <span>
            Grounded in CVPR/NeurIPS (2023–2025), Official PyTorch/TensorFlow/OpenCV Docs, and NIST CSF 2.0
          </span>
          <span>Local GitHub remote unavailable · Use Export Bundle to push to GitHub</span>
        </div>
      </footer>
    </div>
  );
}
