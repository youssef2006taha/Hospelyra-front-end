import api from "./axios";

export const getCurrentPlatformUser = () => api.get("/auth/platform/me");

export const getPendingHospitals = () => api.get("/hospitals/pending");

export const approveHospitalById = (id) =>
  api.patch(`/hospitals/${id}/approve`);

export const rejectHospitalById = (id) =>
  api.patch(`/hospitals/${id}/reject`);

export const createHospital = (payload) => api.post("/hospitals", payload);

export const getHospitalManagerIdentityUrl = (hospitalId) =>
  api.get(`/documents/hospitals/${hospitalId}/manager-identity`);

export const getHospitalOwnershipDocUrl = (hospitalId, index) =>
  api.get(`/documents/hospitals/${hospitalId}/ownership/${index}`);