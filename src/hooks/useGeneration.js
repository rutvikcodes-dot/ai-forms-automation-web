import { useRetrieval } from "./useRetrieval";

export const useGeneration = () => {
  const { selectedForm, selectedReport } = useRetrieval();

  return {
    canGenerate: false,
    selectedForm,
    selectedReport,
  };
};
