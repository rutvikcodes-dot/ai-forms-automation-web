import { Database, RefreshCw } from "lucide-react";
import { useWorkspace } from "../../hooks/useWorkspace";
import { getModuleLabel } from "../../utils/modules";

function CountBar({ label, value, total, className }) {
  const percent = total ? Math.round((value / total) * 100) : 0;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-bold text-slate-600">{label}</span>
        <span className="font-black text-slate-950">{value || "-"}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${className}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function RepositoryIndex() {
  const { scan, summary, refreshSummary } = useWorkspace();
  const data = summary.data;
  const moduleName = scan.result?.module?.requested || scan.selectedModule || "module";
  const total = data?.totalRecords ?? 0;
  const forms = data?.countsByType?.form ?? 0;
  const reports = data?.countsByType?.report ?? 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm shadow-slate-200/70" aria-label="Repository index summary">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-indigo-700">
            <Database className="size-4" />
            Index
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-800">{getModuleLabel(moduleName)}</h2>
        </div>
        <button
          className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-indigo-200 hover:text-indigo-700 disabled:opacity-60"
          type="button"
          onClick={refreshSummary}
          disabled={summary.status === "loading" || moduleName === "module"}
          title="Refresh"
        >
          <RefreshCw className={`size-4 ${summary.status === "loading" ? "animate-spin" : ""}`} />
        </button>
      </div>

      {summary.status === "error" && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{summary.error}</p>}

      <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-center">
        <p className="text-4xl font-extrabold text-slate-800">{data ? total : "-"}</p>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Indexed records</p>
      </div>

      <div className="mt-5 grid gap-4">
        <CountBar label="Forms" value={forms} total={total} className="bg-indigo-600" />
        <CountBar label="Reports" value={reports} total={total} className="bg-teal-500" />
      </div>
    </section>
  );
}
