import { useRetrieval } from "../../hooks/useRetrieval";

export function Requirements() {
  const { result } = useRetrieval();

  if (!result) return null;

  const requirements = result.requirements || [];
  const extraction = result.requirementExtraction;
  const isDeferred = extraction?.strategy?.includes("deferred");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm shadow-slate-200/70">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Requirements</p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-800">
            {requirements.length ? `${requirements.length} notes found` : isDeferred ? "Parser deferred" : "No notes found"}
          </h2>
        </div>
        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">{extraction?.strategy || "none"}</span>
      </div>

      {requirements.length > 0 && (
        <div className="mt-5 grid gap-3">
          {requirements.slice(0, 3).map((requirement) => (
            <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium leading-6 text-slate-600" key={requirement.id}>
              <strong className="mr-2 text-indigo-700">{requirement.id}</strong>
              {requirement.text}
            </p>
          ))}
        </div>
      )}

      {isDeferred && (
        <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">Redline/style parsing will be handled in the next phase.</p>
      )}
    </section>
  );
}
