import { useEffect, useState } from "react";
import { Patient } from "../types/Patient";
import { fetchPatients } from "../services/getPatient";

export const usePatients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPatients = async () => {
      try {
        const data = await fetchPatients();
        setPatients(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getPatients();
  }, []);

  const addPatient = (newPatient: Patient) => {
    setPatients((prev) => [
      {
        ...newPatient,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const updatePatient = (updatedPatient: Patient) => {
    setPatients((prev) =>
      prev.map((patient) =>
        patient.id === updatedPatient.id ? updatedPatient : patient
      )
    );
  };

  const deletePatient = (patientId: string) => {
    setPatients((prev) => prev.filter((patient) => patient.id !== patientId));
  };

  return {
    patients,
    loading,
    addPatient,
    updatePatient,
    deletePatient,
  };
};
