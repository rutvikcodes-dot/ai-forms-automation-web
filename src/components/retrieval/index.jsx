import { ClipboardCheck, FileCode2, ScanSearch } from "lucide-react";
import { useRetrieval } from "../../hooks/useRetrieval";
import { getRevisionLabel } from "../../utils/formatters";
import { getModuleLabel } from "../../utils/modules";
import { MatchMeter } from "../common";

function CandidateCard({ title, type, icon: Icon, candidates, selectedId, onChange }) {
  const selected = candidates.find((candidate) => candidate.id === selectedId) || candidates[0] || null;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm shadow-slate-200/70">
      <div className="flex items-start justify-between gap-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
            <Icon className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">{title}</p>
            <h3 className="mt-2 truncate text-lg font-extrabold text-blue-950/85">{selected?.name || "No match found"}</h3>
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-indigo-200 bg-indigo-600 px-3 py-2 text-xs font-black uppercase tracking-wide text-white shadow-sm shadow-indigo-200">
          {selected?.shortCode || "-"}
        </span>
      </div>

      <select
        className="mt-5 min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        value={selected?.id || ""}
        disabled={!candidates.length}
        onChange={(event) => onChange(type, event.target.value)}
      >
        {candidates.length === 0 && <option value="">No {type} candidates</option>}
        {candidates.map((candidate) => (
          <option value={candidate.id} key={candidate.id}>
            {candidate.name} - {getRevisionLabel(candidate.revision)}
          </option>
        ))}
      </select>

      {selected && (
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-black">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{getRevisionLabel(selected.revision)}</span>

          <span className={`rounded-full px-3 py-1 ${selected.isComplete ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            {selected.isComplete ? "Ready" : "Incomplete"}
          </span>
        </div>
      )}
    </article>
  );
}

export function Retrieval() {
  const { forms, reports, result, scan, selectCandidate } = useRetrieval();

  if (!result) {
    return (
      <section className="grid min-h-[420px] place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm shadow-slate-200/70">
        <div>
          <div className="mx-auto grid size-12 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
            <ScanSearch className="size-6" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-800">Ready for first scan</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">Upload a PDF to see matching form and report candidates.</p>
        </div>
      </section>
    );
  }

  const identity = result.documentIdentity;
  const previous = identity?.previousReference;

  return (
    <section className="grid gap-7" aria-label="Retrieval results">
      <section className="rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm shadow-slate-200/70">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-indigo-700">Detected specification</p>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h2 className="truncate text-2xl font-extrabold text-blue-950/85">{identity?.displayName || result.specification.fileName}</h2>
            <p className="mt-3 text-sm font-medium text-slate-500">
              {getModuleLabel(result.module.requested)} - Target {getRevisionLabel(identity?.targetRevision)} - Previous {getRevisionLabel(previous?.revision)}
            </p>
          </div>
          <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-700">{result.matchPreview.returned} candidates</span>
        </div>
      </section>

      <section className="grid gap-7 lg:grid-cols-2">
        <CandidateCard title="Form" type="form" icon={FileCode2} candidates={forms} selectedId={scan.selectedFormId} onChange={selectCandidate} />
        <CandidateCard title="Report" type="report" icon={ClipboardCheck} candidates={reports} selectedId={scan.selectedReportId} onChange={selectCandidate} />
      </section>
    </section>
  );
}
