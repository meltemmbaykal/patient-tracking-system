import { Patient } from "./Patient";

export interface AddPatientProps {
  open: boolean;
  departments: string[];
  statuses: string[];
  priorities: string[];
  onClose: () => void;
  onSave: (patient: Patient) => void;
}

export const createEmptyPatient = (): Patient => ({
  id: Math.floor(Math.random() * 1_000_000).toString(),

  fullName: "",
  birthDate: "",
  appointmentDate: "",
  createdAt: new Date().toISOString(),

  department: "",
  status: "",
  priority: "",
  bloodType: "",

  isInsured: false,
  isFollowUp: false,
  isVaccinated: false,

  tags: [],
  note_tr: "",
  note_en: "",
});
