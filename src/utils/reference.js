const getPrimaryReference = (result, type) => {
  const referenceGroup = result?.references?.[type];

  return referenceGroup?.selected || referenceGroup?.suggestions?.[0] || referenceGroup?.latest || null;
};

export const getResultState = (result) => {
  if (!result) return "idle";
  if (result.canBuild) return "matched";
  if (getReferenceCount(result) > 0) return "suggestions";
  return "empty";
};

export const getLatestReferences = (result) => ({
  form: getPrimaryReference(result, "forms"),
  report: getPrimaryReference(result, "reports"),
});

export const getReferenceCount = (result) => {
  const forms = getReferenceItems(result, "forms").length;
  const reports = getReferenceItems(result, "reports").length;

  return forms + reports;
};

export const getReferenceItems = (result, type) => {
  const referenceGroup = result?.references?.[type];
  const candidates = referenceGroup?.candidates || referenceGroup?.items || [];
  const suggestions = referenceGroup?.suggestions || [];

  return candidates.length > 0 ? candidates : suggestions;
};

export const getMatchLabel = (referenceGroup) => {
  const status = referenceGroup?.match?.status;

  if (status === "exact") return "Exact match";
  if (status === "suggestions") return "Suggested";
  return "No match";
};
