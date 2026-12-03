import { api } from "./api";
export const connectionsApi = {
  list: () => api("/connections"),
  connect: (id) => api(`/connections/${id}/connect`, { method: "POST" }),
  disconnect: (id) => api(`/connections/${id}/disconnect`, { method: "POST" }),
  getSettings: (id) => api(`/connections/${id}/settings`),
  saveSettings: (id, values) => api(`/connections/${id}/settings`, { method: "PUT", body: { values } }),
  test: (id) => api(`/connections/${id}/test`, { method: "POST" }),
};
