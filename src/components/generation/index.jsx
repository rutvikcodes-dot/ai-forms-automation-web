import { ArrowRight } from "lucide-react";
import { useGeneration } from "../../hooks/useGeneration";
import { useRetrieval } from "../../hooks/useRetrieval";

export function GenerateChanges() {
  const { result } = useRetrieval();
  const { selectedForm, selectedReport } = useGeneration();

  if (!result) return null;

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-semibold text-slate-600">
        Selected: <span className="font-extrabold text-slate-800">{selectedForm?.name || "-"}</span> and{" "}
        <span className="font-extrabold text-slate-800">{selectedReport?.name || "-"}</span>
      </p>
      <button
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-black text-white disabled:opacity-60"
        type="button"
        disabled
      >
        Generate changes
        <ArrowRight className="size-4" />
      </button>
    </section>
  );
}
