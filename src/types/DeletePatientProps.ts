import { Patient } from "./Patient";

export interface DeletePatientProps {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onConfirm: () => void;
}
