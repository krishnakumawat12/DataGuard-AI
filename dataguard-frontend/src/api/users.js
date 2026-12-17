import { apiRequest } from "./client";

export const getUsers = () => apiRequest("/api/users");
export const getUser = (id) => apiRequest(`/api/users/${id}`);
export const getUserActivity = (id) => apiRequest(`/api/users/${id}/activity`);
export const getUserRisk = (id) => apiRequest(`/api/users/${id}/risk`);
