import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { indexingService } from "../services/indexing.service";
import { retrievalService } from "../services/retrieval.service";
import { progressStages } from "./workspace.constants";
import { WorkspaceContext } from "./workspace.context";

const getStageIndex = (key) => progressStages.findIndex((stage) => stage.key === key);

export function WorkspaceProvider({ children }) {
  const [health, setHealth] = useState({ status: "checking", data: null, error: null });
  const [summary, setSummary] = useState({ status: "idle", data: null, error: null });
  const [scan, setScan] = useState({
    status: "idle",
    stageKey: "ready",
    result: null,
    error: null,
    selectedFile: null,
    selectedModule: null,
    selectedFormId: "",
    selectedReportId: "",
  });
  const timerRef = useRef(null);

  const clearStageTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const refreshHealth = useCallback(async () => {
    setHealth({ status: "checking", data: null, error: null });

    try {
      const data = await indexingService.getHealth();
      setHealth({ status: "online", data, error: null });
    } catch (error) {
      setHealth({ status: "offline", data: null, error: error.message });
    }
  }, []);

  const refreshSummary = useCallback(async () => {
    setSummary((current) => ({ ...current, status: "loading", error: null }));

    try {
      const moduleName = scan.result?.module?.requested || scan.selectedModule || null;
      const data = moduleName ? await indexingService.getIndexStatus(moduleName) : null;
      setSummary({ status: "ready", data, error: null });
    } catch (error) {
      setSummary({ status: "error", data: null, error: error.message });
    }
  }, [scan.result?.module?.requested, scan.selectedModule]);

  const startStageLoop = useCallback(() => {
    clearStageTimer();
    setScan((current) => ({ ...current, stageKey: "uploading" }));

    timerRef.current = setInterval(() => {
      setScan((current) => {
        const currentIndex = getStageIndex(current.stageKey);
        const nextStage = progressStages[Math.min(currentIndex + 1, progressStages.length - 2)];

        if (current.status !== "scanning" || !nextStage || nextStage.key === current.stageKey) {
          return current;
        }

        return { ...current, stageKey: nextStage.key };
      });
    }, 900);
  }, [clearStageTimer]);

  const runRetrieval = useCallback(
    async (file, moduleName) => {
      if (!file) return;

      clearStageTimer();
      setScan({
        status: "scanning",
        stageKey: "uploading",
        result: null,
        error: null,
        selectedFile: file,
        selectedModule: moduleName,
        selectedFormId: "",
        selectedReportId: "",
      });
      startStageLoop();

      try {
        const result = await retrievalService.retrieveSpecificationReferences(file, moduleName);
        clearStageTimer();
        setScan({
          status: "success",
          stageKey: "done",
          result,
          error: null,
          selectedFile: file,
          selectedModule: moduleName,
          selectedFormId: result.matchPreview?.matches?.find((match) => match.type === "form")?.id || "",
          selectedReportId: result.matchPreview?.matches?.find((match) => match.type === "report")?.id || "",
        });
      } catch (error) {
        clearStageTimer();
        setScan((current) => ({
          ...current,
          status: "error",
          error: error.message,
        }));
      }
    },
    [clearStageTimer, startStageLoop]
  );

  const resetWorkspace = useCallback(() => {
    clearStageTimer();
    setScan({
      status: "idle",
      stageKey: "ready",
      result: null,
      error: null,
      selectedFile: null,
      selectedModule: null,
      selectedFormId: "",
      selectedReportId: "",
    });
  }, [clearStageTimer]);

  const selectCandidate = useCallback((type, id) => {
    setScan((current) => ({
      ...current,
      selectedFormId: type === "form" ? id : current.selectedFormId,
      selectedReportId: type === "report" ? id : current.selectedReportId,
    }));
  }, []);

  useEffect(() => {
    refreshHealth();

    return clearStageTimer;
  }, [clearStageTimer, refreshHealth]);

  const currentStage = progressStages.find((stage) => stage.key === scan.stageKey) || progressStages[0];
  const value = useMemo(
    () => ({
      health,
      summary,
      scan,
      stages: progressStages,
      currentStage,
      refreshHealth,
      refreshSummary,
      resetWorkspace,
      runRetrieval,
      selectCandidate,
    }),
    [currentStage, health, refreshHealth, refreshSummary, resetWorkspace, runRetrieval, scan, selectCandidate, summary]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}
