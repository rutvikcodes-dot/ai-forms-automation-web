import { getJson } from "./http";

export const getHealth = () => getJson("/health");
