
import { apiRequest } from "./client";

export const getUsers = () => apiRequest("/api/users");

export const createUser = (user) =>
  apiRequest("/api/users", {
    method: "POST",
    body: JSON.stringify(user),
  });

export const getUser = (id) => apiRequest(`/api/users/${id}`);
export const getUserActivity = (id) =>
  apiRequest(`/api/users/${id}/activity`);
export const getUserRisk = (id) =>
  apiRequest(`/api/users/${id}/risk`);
