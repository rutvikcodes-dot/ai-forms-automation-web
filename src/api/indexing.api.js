import { getJson } from "./http";

export const getIndexStatus = (moduleName) => {
  const queryString = moduleName ? `?moduleName=${encodeURIComponent(moduleName)}` : "";

  return getJson(`/indexing/status${queryString}`);
};

export const getIndexSample = (moduleName, limit = 5) =>
  getJson(`/indexing/sample?moduleName=${encodeURIComponent(moduleName)}&limit=${encodeURIComponent(limit)}`);
