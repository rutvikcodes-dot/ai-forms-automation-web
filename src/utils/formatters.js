export const formatBytes = (bytes = 0) => {
  if (!bytes) return "0 B";

  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** index;

  return `${value.toFixed(value >= 10 || index === 0 ? 0 : 1)} ${units[index]}`;
};

export const formatDateTime = (value) => {
  if (!value) return "Not scanned yet";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

export const getRevisionLabel = (revision) => {
  if (revision == null) return "No revision";
  if (typeof revision === "number") return `Rev.${revision}`;
  return revision?.label || "No revision";
};

export const getCompletionLabel = (isComplete) => (isComplete ? "Complete" : "Missing files");
