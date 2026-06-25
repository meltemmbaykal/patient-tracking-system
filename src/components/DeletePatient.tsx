import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { DeletePatientProps } from "../types/DeletePatientProps";

const DeletePatient = ({
  open,
  patient,
  onClose,
  onConfirm,
}: DeletePatientProps) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{t("deletePatient")}</DialogTitle>

      <DialogContent>
        <DialogContentText>
          {t("deletePatientMessage", { name: patient?.fullName })}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>{t("no")}</Button>

        <Button color="error" variant="contained" onClick={onConfirm}>
          {t("yes")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeletePatient;
