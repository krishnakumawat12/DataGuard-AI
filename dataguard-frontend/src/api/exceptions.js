import { apiRequest } from "./client";

export const getExceptions = () => apiRequest("/api/exceptions");
export const createException = (data) =>
  apiRequest("/api/exceptions", { method: "POST", body: JSON.stringify(data) });
export const deleteException = (id) =>
  apiRequest(`/api/exceptions/${id}`, { method: "DELETE" });
