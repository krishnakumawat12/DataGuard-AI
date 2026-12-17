import { apiRequest } from "./client";

export const getAlerts = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, value);
  });
  return apiRequest(`/api/alerts${query.toString() ? `?${query}` : ""}`);
};

export const getAlert = (id) => apiRequest(`/api/alerts/${id}`);
export const updateAlert = (id, data) =>
  apiRequest(`/api/alerts/${id}`, { method: "PATCH", body: JSON.stringify(data) });
