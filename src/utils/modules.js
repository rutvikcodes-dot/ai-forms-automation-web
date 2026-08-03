const moduleLabels = {
  "activity-monitoring": "Activity Monitoring",
  bsa: "BSA",
  ERS: "ERS",
  "fe-process-sheet": "FE Process Sheet",
  iavc: "IAVC",
  "ism-isps-mlc": "ISM / ISPS / MLC",
  "marine-component": "Marine Component",
  "Miscellaneous-x-Reporting": "Miscellaneous Reporting",
  PCS: "PCS",
  Periodic_Surveys: "Periodic Surveys",
  rps: "RPS",
  "ship-vetting": "Ship Vetting",
  Ship_Recycling: "Ship Recycling",
  "single-voyage": "Single Voyage",
  SI_Module: "SI Module",
  ssa: "SSA",
  tawa: "TAWA",
  tp: "TP",
  Welding_Consumables: "Welding Consumables",
};

export const getModuleLabel = (value) =>
  moduleLabels[value] ||
  String(value || "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export const formModuleOptions = [
  "activity-monitoring",
  "bsa",
  "ERS",
  "fe-process-sheet",
  "iavc",
  "ism-isps-mlc",
  "marine-component",
  "Miscellaneous-x-Reporting",
  "PCS",
  "Periodic_Surveys",
  "rps",
  "ship-vetting",
  "Ship_Recycling",
  "single-voyage",
  "SI_Module",
  "ssa",
  "tawa",
  "tp",
  "Welding_Consumables",
].map((value) => ({
  value,
  label: getModuleLabel(value),
}));
