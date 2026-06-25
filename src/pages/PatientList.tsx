import {
  Box,
  Typography,
  CircularProgress,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonAdd from "@mui/icons-material/PersonAdd";
import { useState } from "react";
import PatientTable from "../components/PatientTable";
import { Patient } from "../types/Patient";
import { useTranslation } from "react-i18next";
import EditPatient from "../components/EditPatient";
import DeletePatient from "../components/DeletePatient";
import AddPatient from "../components/AddPatient";
import { getDepartmentLabel } from "../utils/departmentMap";
import { usePatients } from "../hooks/usePatients";
import { usePatientFilters } from "../hooks/usePatientFilters";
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
    setEditOpen(false);
  };

  const handleDelete = (patient: Patient) => {
    setSelectedPatient(patient);
    setDeleteOpen(true);
  };
  const confirmDelete = () => {
    if (!selectedPatient) return;

    deletePatient(selectedPatient.id);
    setDeleteOpen(false);
    setSelectedPatient(null);
  };

  const handleAddPatient = (newPatient: Patient) => {
    addPatient(newPatient);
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
        sx={{ mb: 4, mt: 5, fontWeight: 700, color: "primary.main" }}
      >
        {t("patientList")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mx: "10px",
          mb: 3,
          mt: 6,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <TextField
            label={t("searchName")}
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            sx={{
              width: 220,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#fff",
              },
            }}
            slotProps={{
              input: {
                endAdornment: searchName && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearchName("")}>
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <FormControl
            sx={{
              width: 200,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#fff",
              },
            }}
          >
            <InputLabel sx={{ backgroundColor: "#fff", px: 0.5, zIndex: 1 }}>
              {t("department")}
            </InputLabel>
            <Select
              value={filters.department}
              onChange={(e) => handleFilterChange("department", e.target.value)}
            >
              <MenuItem value="">{t("departments.all")}</MenuItem>
              {departments.map((department) => (
                <MenuItem key={department} value={department}>
                  {getDepartmentLabel(department, t)}
                </MenuItem>
              ))}
            </Select>
            {filters.department && (
              <IconButton
                size="small"
                onClick={() => handleFilterChange("department", "")}
                sx={{
                  position: "absolute",
                  right: 32,
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </FormControl>
        </Box>
        <Button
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
    </>
  );
};
export default PatientList;
