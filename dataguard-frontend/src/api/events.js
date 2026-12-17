import { apiRequest } from "./client";
export const getEvents = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") query.set(key, value);
  });
  return apiRequest(`/api/events${query.toString() ? `?${query}` : ""}`);
};
export const createEvent = (data) =>
  apiRequest("/api/events", { method: "POST", body: JSON.stringify(data) });
