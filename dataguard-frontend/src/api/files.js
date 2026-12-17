import { apiRequest } from "./client";

export const getFiles = () => apiRequest("/api/files");
export const getFile = (id) => apiRequest(`/api/files/${id}`);
