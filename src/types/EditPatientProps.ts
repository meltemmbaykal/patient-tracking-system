import { Patient } from "./Patient";

export interface EditPatientProps {
  open: boolean;
  patient: Patient | null;
  departments: string[] | null;
  statuses: string[] | null;
  priorities: string[] | null;
  onClose: () => void;
  onSave: (patient: Patient) => void;
}
