import { useRef, useState } from "react";
import { formModuleOptions } from "../utils/modules";
import { uploadService } from "../services/upload.service";
import { useWorkspace } from "./useWorkspace";

export const useUpload = () => {
  const inputRef = useRef(null);
  const { scan, resetWorkspace, runRetrieval } = useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [selectedModule, setSelectedModule] = useState(formModuleOptions[0]?.value || "");
  const isBusy = scan.status === "scanning";
  const selectedFile = pendingFile || scan.selectedFile;

  const selectFile = (file) => {
    if (!file || isBusy) return;
    if (scan.result || scan.status === "error") {
      resetWorkspace();
    }

    setPendingFile(file);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const submitSelectedFile = () => {
    if (!uploadService.canUpload(selectedFile, selectedModule, isBusy)) return;
    setPendingFile(null);
    runRetrieval(selectedFile, selectedModule);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  };

  const clearUpload = () => {
    setPendingFile(null);
    resetWorkspace();

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return {
    inputRef,
    isBusy,
    isDragging,
    selectedFile,
    selectedModule,
    hasPendingFile: Boolean(pendingFile),
    scan,
    formModuleOptions,
    clearUpload,
    handleDrop,
    selectFile,
    setIsDragging,
    setSelectedModule,
    submitSelectedFile,
  };
};
