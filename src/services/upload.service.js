import { validateUploadFile } from "../api";

export const uploadService = {
  canUpload(file, moduleName, isBusy) {
    return validateUploadFile(file) && Boolean(moduleName) && !isBusy;
  },
};
