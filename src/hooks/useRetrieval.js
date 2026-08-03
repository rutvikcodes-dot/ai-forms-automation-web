import { useMemo } from "react";
import { useWorkspace } from "./useWorkspace";

const getCandidatesByType = (result, type) => result?.matchPreview?.matches?.filter((match) => match.type === type) || [];

export const useRetrieval = () => {
  const { scan, selectCandidate } = useWorkspace();
  const result = scan.result;
  const forms = useMemo(() => getCandidatesByType(result, "form"), [result]);
  const reports = useMemo(() => getCandidatesByType(result, "report"), [result]);
  const selectedForm = forms.find((candidate) => candidate.id === scan.selectedFormId) || forms[0] || null;
  const selectedReport = reports.find((candidate) => candidate.id === scan.selectedReportId) || reports[0] || null;

  return {
    forms,
    reports,
    result,
    scan,
    selectedForm,
    selectedReport,
    selectCandidate,
  };
};
