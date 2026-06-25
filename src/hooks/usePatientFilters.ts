import { useMemo, useState } from "react";
import { Patient } from "../types/Patient";

export const usePatientFilters = (patients: Patient[]) => {
  const [searchName, setSearchName] = useState("");

  const [filters, setFilters] = useState({
    department: "",
    status: "",
    priority: "",
  });

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const matchesName = patient.fullName
        .toLowerCase()
        .includes(searchName.toLowerCase());

      const matchesDepartment = filters.department
        ? patient.department === filters.department
        : true;

      const matchesStatus = filters.status
        ? patient.status === filters.status
        : true;

      const matchesPriority = filters.priority
        ? patient.priority === filters.priority
        : true;

      return (
        matchesName && matchesDepartment && matchesStatus && matchesPriority
      );
    });
  }, [patients, searchName, filters]);

  return {
    searchName,
    setSearchName,
    filters,
    handleFilterChange,
    filteredPatients,
  };
};
