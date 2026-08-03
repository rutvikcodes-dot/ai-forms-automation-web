import { postFormData } from "./http";

export const retrieveSpecificationReferences = (file, moduleName) => {
  const formData = new FormData();
  formData.append("specification", file);
  formData.append("moduleName", moduleName);

  return postFormData("/retrieval/specification", formData);
};
