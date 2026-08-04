import { Play, RefreshCw, UploadCloud } from "lucide-react";
import { useUpload } from "../../hooks/useUpload";
import { formatBytes } from "../../utils/formatters";

const acceptedTypes = ".pdf";

export function Upload() {
  const {
    inputRef,
    isBusy,
    isDragging,
    selectedFile,
    selectedModule,
    hasPendingFile,
    scan,
    clearUpload,
    formModuleOptions,
    handleDrop,
    selectFile,
    setIsDragging,
    setSelectedModule,
    submitSelectedFile,
  } = useUpload();
  const fileStatus = hasPendingFile
    ? "Ready to submit"
    : scan.status === "success"
      ? "Scan complete"
      : scan.status === "error"
        ? "Needs attention"
        : "Ready to scan";

  return (
    <section
      className={`rounded-2xl border bg-white px-7 py-6 shadow-sm shadow-slate-200/70 ${isDragging ? "border-indigo-300 ring-4 ring-indigo-100" : "border-slate-200"}`}
      aria-label="Upload specification"
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input ref={inputRef} className="sr-only" type="file" accept={acceptedTypes} onChange={(event) => selectFile(event.target.files?.[0])} />

      <div className="grid gap-6 lg:grid-cols-[1fr_240px_auto] lg:items-end">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-indigo-700">Specification</p>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-blue-950/85">{selectedFile?.name || "Upload requirement PDF"}</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">
            {selectedFile ? `${formatBytes(selectedFile.size)} - ${fileStatus}` : "Choose module and upload the PDF."}
          </p>
        </div>

        <label className="grid gap-1.5">
          <span className="text-xs font-bold text-slate-500">Module</span>
          <select
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            value={selectedModule}
            disabled={isBusy}
            onChange={(event) => setSelectedModule(event.target.value)}
          >
            {formModuleOptions.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
          {selectedFile && (
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-black text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              type="button"
              disabled={isBusy || !selectedModule}
              onClick={submitSelectedFile}
            >
              <Play className="size-4 fill-current" />
              {isBusy ? "Scanning" : hasPendingFile ? "Submit" : "Scan again"}
            </button>
          )}

          <button
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-black shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
              selectedFile
                ? "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
            type="button"
            disabled={isBusy || !selectedModule}
            onClick={() => inputRef.current?.click()}
          >
            <UploadCloud className="size-4" />
            {selectedFile ? "Replace" : isBusy ? "Scanning" : "Choose file"}
          </button>

          {(selectedFile || scan.result) && (
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-black text-slate-600 transition hover:border-indigo-200 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              type="button"
              disabled={isBusy}
              onClick={clearUpload}
            >
              <RefreshCw className="size-4" />
              Clear
            </button>
          )}
        </div>
      </div>

      {scan.status === "error" && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{scan.error}</p>}
    </section>
  );
}
