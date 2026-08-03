import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useWorkspace } from "../../hooks/useWorkspace";

export function Progress() {
  const { stages, currentStage, scan } = useWorkspace();
  const activeIndex = stages.findIndex((stage) => stage.key === currentStage.key);
  const isError = scan.status === "error";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm shadow-slate-200/70" aria-label="Scanning progress">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-indigo-700">
            <ShieldCheck className="size-4" />
            Progress
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-800">{isError ? "Stopped" : currentStage.label}</h2>
        </div>
        <span className={`text-2xl font-black ${isError ? "text-red-600" : "text-indigo-700"}`}>{isError ? "!" : `${currentStage.weight}%`}</span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${isError ? "bg-red-500" : "bg-indigo-600"}`} style={{ width: `${currentStage.weight}%` }} />
      </div>

      <div className="mt-4 grid gap-2">
        {stages.slice(1).map((stage, index) => {
          const done = scan.status === "success" || index + 1 <= activeIndex;

          return (
            <div className={`flex items-center gap-2 text-sm font-semibold ${done ? "text-slate-700" : "text-slate-400"}`} key={stage.key}>
              <CheckCircle2 className={`size-4 ${done ? "text-indigo-600" : "text-slate-300"}`} />
              {stage.label}
            </div>
          );
        })}
      </div>

      {scan.error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{scan.error}</p>}
    </section>
  );
}
