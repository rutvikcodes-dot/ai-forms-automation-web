import { useRef, useState } from "react";
import { formModuleOptions } from "../utils/modules";
import { uploadService } from "../services/upload.service";
import { useWorkspace } from "./useWorkspace";

export const useUpload = () => {
  const inputRef = useRef(null);
  const { scan, resetWorkspace, runRetrieval } = useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedModule, setSelectedModule] = useState(formModuleOptions[0]?.value || "");
  const isBusy = scan.status === "scanning";

  const submitFile = (file) => {
    if (!uploadService.canUpload(file, selectedModule, isBusy)) return;
    runRetrieval(file, selectedModule);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    submitFile(event.dataTransfer.files?.[0]);
  };

  return {
    inputRef,
    isBusy,
    isDragging,
    selectedFile: scan.selectedFile,
    selectedModule,
    scan,
    formModuleOptions,
    handleDrop,
    resetWorkspace,
    setIsDragging,
    setSelectedModule,
    submitFile,
  };
};
