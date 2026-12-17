import { apiRequest } from "./client";

export const getDashboardSummary = () => apiRequest("/api/dashboard/summary");
export const getRiskTrend = () => apiRequest("/api/dashboard/risk-trend");
export const getRecentAlerts = () => apiRequest("/api/dashboard/recent-alerts");
