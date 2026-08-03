import { Activity, DatabaseZap, GitBranch } from "lucide-react";
import { useWorkspace } from "../hooks/useWorkspace";

export function MainLayout({ children }) {
  const { health, refreshHealth } = useWorkspace();
  const isOnline = health.status === "online";

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-6 rounded-2xl border border-slate-200/70 bg-white/90 px-8 py-7 shadow-sm shadow-slate-200/70 backdrop-blur xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-5">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-800 text-white shadow-sm">
            <GitBranch className="size-5" />
          </div>
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-indigo-700">
              <Activity className="size-3.5" />
              AI Forms Automation
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">Requirement to revision workspace</h1>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-500">
              Upload a revision specification, retrieve previous form/report references, and prepare the phase 2 generation handoff.
            </p>
          </div>
        </div>
        <button
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-extrabold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
            isOnline ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"
          }`}
          type="button"
          onClick={refreshHealth}
        >
          <DatabaseZap className="size-4" />
          <span className={`size-2 rounded-full ${isOnline ? "bg-emerald-500" : "bg-red-500"}`} aria-hidden="true" />
          {isOnline ? "Backend online" : health.status === "checking" ? "Checking backend" : "Backend offline"}
        </button>
      </header>

      {children}
    </main>
  );
}
