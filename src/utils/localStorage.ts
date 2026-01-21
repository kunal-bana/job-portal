import type{ JobApplication } from "../interfaces/Application";

const STORAGE_KEY = "appliedJobs";

export const getAppliedJobs = (): JobApplication[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveAppliedJob = (application: JobApplication): void => {
  const existing = getAppliedJobs();
  existing.push(application);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
};
