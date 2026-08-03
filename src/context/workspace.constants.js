export const progressStages = [
  { key: "ready", label: "Ready", helper: "Waiting for a specification file.", weight: 0 },
  { key: "uploading", label: "Uploading", helper: "Sending the PDF and module to retrieval.", weight: 16 },
  { key: "parsing", label: "Reading PDF", helper: "Detecting object name, target revision, and footer identity.", weight: 36 },
  { key: "forms", label: "Extracting notes", helper: "Collecting requirement comments for phase 2.", weight: 54 },
  { key: "reports", label: "Vector search", helper: "Matching the previous revision in pgvector.", weight: 76 },
  { key: "matching", label: "Candidate selection", helper: "Preparing form and report options.", weight: 92 },
  { key: "done", label: "Selection ready", helper: "Choose references before generation.", weight: 100 },
];
