import { Box, Typography, CircularProgress, Button } from "@mui/material";
import PersonAdd from "@mui/icons-material/PersonAdd";
import { useState } from "react";
import PatientTable from "../components/PatientTable";
import { Patient } from "../types/Patient";
import { useTranslation } from "react-i18next";
import EditPatient from "../components/EditPatient";
import DeletePatient from "../components/DeletePatient";
import AddPatient from "../components/AddPatient";
import { usePatients } from "../hooks/usePatients";
import { usePatientFilters } from "../hooks/usePatientFilters";
import PatientToolbar from "../components/PatientToolbar";
import SuccessSnackbar from "../components/SuccessSnackbar";
const PatientList = () => {
  const { patients, loading, addPatient, updatePatient, deletePatient } =
    usePatients();
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const departments = Array.from(
    new Set(patients.map((patient) => patient.department))
  );
  const statuses = Array.from(new Set(patients.map((p) => p.status)));
  const priorities = Array.from(new Set(patients.map((p) => p.priority)));
  const { t } = useTranslation();
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showSuccessToast = (message: string) => {
    setToastMessage(message);
    setToastOpen(true);
  };

  const {
    searchName,
    setSearchName,
    filters,
    handleFilterChange,
    filteredPatients,
  } = usePatientFilters(patients);

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setEditOpen(true);
  };
  const handleSave = (updatedPatient: Patient) => {
    updatePatient(updatedPatient);
    showSuccessToast(t("toast.patientUpdated"));
    setEditOpen(false);
  };

  const handleDelete = (patient: Patient) => {
    setSelectedPatient(patient);
    setDeleteOpen(true);
  };
  const confirmDelete = () => {
    if (!selectedPatient) return;

    deletePatient(selectedPatient.id);
    showSuccessToast(t("toast.patientDeleted"));
    setDeleteOpen(false);
    setSelectedPatient(null);
  };

  const handleAddPatient = (newPatient: Patient) => {
    addPatient(newPatient);
    showSuccessToast(t("toast.patientAdded"));
    setAddOpen(false);
  };
  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }
  return (
    <>
      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 5, fontWeight: 700, color: "primary.main" }}
      >
        {t("patientList")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          mx: 2,
        }}
      >
        <PatientToolbar
          searchName={searchName}
          setSearchName={setSearchName}
          department={filters.department}
          departments={departments}
          onDepartmentChange={(value) =>
            handleFilterChange("department", value)
          }
          t={t}
        />
        <Button
          size="small"
          variant="contained"
          startIcon={<PersonAdd />}
          onClick={() => setAddOpen(true)}
          sx={{
            height: 56,
            borderRadius: 2,
            px: 3,
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          {t("addPatient")}
        </Button>
      </Box>
      <AddPatient
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={handleAddPatient}
        departments={departments}
        statuses={statuses}
        priorities={priorities}
      />
      <PatientTable
        patients={filteredPatients}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <EditPatient
        open={editOpen}
        patient={selectedPatient}
        departments={departments}
        statuses={statuses}
        priorities={priorities}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />
      <DeletePatient
        open={deleteOpen}
        patient={selectedPatient}
        onClose={() => setDeleteOpen(false)}
        onConfirm={confirmDelete}
      />
      <SuccessSnackbar
        open={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      />
    </>
  );
};
export default PatientList;
