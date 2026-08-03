import { getJson } from "./http";

export const getIndexStatus = (moduleName) => getJson(`/indexing/status${moduleName ? `?moduleName=${encodeURIComponent(moduleName)}` : ""}`);

export const getIndexSample = (moduleName, limit = 5) =>
  getJson(`/indexing/sample?moduleName=${encodeURIComponent(moduleName)}&limit=${encodeURIComponent(limit)}`);
