import { Patient } from "../types/Patient";

const API_URL = "https://v0-json-api-three.vercel.app/api/data";

export const fetchPatients = async (): Promise<Patient[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Hasta listesi alınamadı");
  }

  const data = await response.json();

  return data;
};
