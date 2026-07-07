import { useEffect, useState } from "react";
import * as yup from "yup";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  Stack,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
  Chip,
  Typography,
  FormHelperText,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { addPatientSchema } from "../utils/validation/addPatientSchema";

import { Patient } from "../types/Patient";
import { AddPatientProps, createEmptyPatient } from "../types/AddPatientProps";

import { getStatusLabel } from "../utils/statusMap";
import { getPriorityLabel } from "../utils/priority";
import { getDepartmentLabel } from "../utils/departmentMap";
import { getTagLabel, getTagColor, allTags } from "../utils/tagMap";

import ConfirmDialog from "./ConfirmDialog";

import i18n from "../i18n";
import BooleanField from "./BooleanField";

const AddPatient = ({
  open,
  departments,
  statuses,
  priorities,
  onClose,
  onSave,
}: AddPatientProps) => {
  const { t } = useTranslation();
  const [form, setForm] = useState<Patient>(createEmptyPatient());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(createEmptyPatient());
    }
  }, [open]);

  const handleCancelClick = () => {
    setCancelConfirmOpen(true);
  };

  const handleCancelConfirm = () => {
    setCancelConfirmOpen(false);
    setForm(createEmptyPatient());
    setErrors({});
    onClose();
  };

  const handleChange = (field: keyof Patient, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClose = () => {
    setForm(createEmptyPatient());
    setErrors({});
    onClose();
  };

  const handleBooleanChange = (field: keyof Patient, value: boolean) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTagToggle = (tag: string) => {
    setForm((prev) => {
      const currentTags = prev.tags ?? [];

      const tags = currentTags.includes(tag)
        ? currentTags.filter((item) => item !== tag)
        : [...currentTags, tag];

      return {
        ...prev,
        tags,
      };
    });
  };

  const handleSave = async () => {
    try {
      await addPatientSchema.validate(form, {
        abortEarly: false,
      });

      setErrors({});
      onSave(form);
      onClose();
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const validationErrors: Record<string, string> = {};

        err.inner.forEach((error) => {
          if (error.path) {
            validationErrors[error.path] = error.message;
          }
        });

        setErrors(validationErrors);
      }
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        sx={{
          "& .MuiPaper-root": {
            borderRadius: 4,
            backgroundColor: "grey.200",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: "1.4rem",
            fontWeight: 700,
            color: "rgb(97, 95, 95)",

            borderBottom: "1px solid",
            borderColor: "grey.300",
            py: 1,
            px: 3,
            backgroundColor: "rgb(217, 215, 215)",
          }}
        >
          {t("addPatient")}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label={t("table.fullName")}
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              error={!!errors.fullName}
              helperText={errors.fullName && t(errors.fullName)}
              fullWidth
            />
            <TextField
              label={t("table.birthDate")}
              type="date"
              value={form.birthDate}
              onChange={(e) => handleChange("birthDate", e.target.value)}
              error={!!errors.birthDate}
              helperText={errors.birthDate && t(errors.birthDate)}
              fullWidth
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />

            <FormControl fullWidth error={!!errors.department}>
              <InputLabel>{t("table.department")}</InputLabel>

              <Select
                label={t("table.department")}
                value={form.department}
                onChange={(e) => handleChange("department", e.target.value)}
              >
                {departments.map((department) => (
                  <MenuItem key={department} value={department}>
                    {getDepartmentLabel(department, t)}
                  </MenuItem>
                ))}
              </Select>

              <FormHelperText>
                {errors.department && t(errors.department)}
              </FormHelperText>
            </FormControl>

            <FormControl fullWidth error={!!errors.status}>
              <InputLabel>{t("table.status")}</InputLabel>

              <Select
                label={t("table.status")}
                value={form.status}
                onChange={(e) => handleChange("status", e.target.value)}
              >
                {statuses.map((status) => (
                  <MenuItem key={status} value={status}>
                    {getStatusLabel(status, t)}
                  </MenuItem>
                ))}
              </Select>

              <FormHelperText>
                {errors.status && t(errors.status)}
              </FormHelperText>
            </FormControl>

            <FormControl fullWidth error={!!errors.priority}>
              <InputLabel>{t("table.priority")}</InputLabel>

              <Select
                label={t("table.priority")}
                value={form.priority}
                onChange={(e) => handleChange("priority", e.target.value)}
              >
                {priorities.map((priority) => (
                  <MenuItem key={priority} value={priority}>
                    {getPriorityLabel(priority, t)}
                  </MenuItem>
                ))}
              </Select>

              <FormHelperText>
                {errors.priority && t(errors.priority)}
              </FormHelperText>
            </FormControl>

            <TextField
              label={t("table.appointmentDate")}
              type="date"
              value={form.appointmentDate}
              onChange={(e) => handleChange("appointmentDate", e.target.value)}
              error={!!errors.appointmentDate}
              helperText={errors.appointmentDate && t(errors.appointmentDate)}
              fullWidth
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />

            <BooleanField
              label={t("table.isInsured")}
              value={form.isInsured}
              onChange={(value) => handleBooleanChange("isInsured", value)}
            />

            <BooleanField
              label={t("table.isFollowUp")}
              value={form.isFollowUp}
              onChange={(value) => handleBooleanChange("isFollowUp", value)}
            />

            <BooleanField
              label={t("table.isVaccinated")}
              value={form.isVaccinated}
              onChange={(value) => handleBooleanChange("isVaccinated", value)}
            />

            <Stack spacing={1}>
              <Typography sx={{ fontWeight: 500 }}>
                {t("table.tags")}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap", gap: 1 }}
              >
                {allTags.map((tag) => {
                  const selected = form.tags.includes(tag);

                  return (
                    <Chip
                      key={tag}
                      clickable
                      onClick={() => handleTagToggle(tag)}
                      label={getTagLabel(tag, t)}
                      variant={selected ? "filled" : "outlined"}
                      sx={{
                        backgroundColor: selected
                          ? getTagColor(tag)
                          : "grey.200",
                        borderColor: selected ? getTagColor(tag) : "grey.400",
                        color: selected ? "#fff" : "text.secondary",
                        fontWeight: 500,
                      }}
                    />
                  );
                })}
              </Stack>
            </Stack>

            <TextField
              label={t("table.diagnosis")}
              value={
                i18n.language === "tr"
                  ? form.diagnosis_tr ?? ""
                  : form.diagnosis_en ?? ""
              }
              onChange={(e) =>
                handleChange(
                  i18n.language === "tr" ? "diagnosis_tr" : "diagnosis_en",
                  e.target.value
                )
              }
              fullWidth
            />

            <TextField
              multiline
              rows={4}
              label={t("note")}
              value={
                i18n.language === "tr" ? form.note_tr ?? "" : form.note_en ?? ""
              }
              onChange={(e) =>
                handleChange(
                  i18n.language === "tr" ? "note_tr" : "note_en",
                  e.target.value
                )
              }
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCancelClick}>{t("cancel")}</Button>{" "}
          <Button variant="contained" onClick={handleSave}>
            {t("save")}
          </Button>
        </DialogActions>
      </Dialog>
      <ConfirmDialog
        open={cancelConfirmOpen}
        title={t("confirm.title")}
        message={t("confirm.cancelOperation")}
        confirmText={t("yes")}
        cancelText={t("no")}
        confirmColor="error"
        onCancel={() => setCancelConfirmOpen(false)}
        onConfirm={handleCancelConfirm}
      />
    </>
  );
};

export default AddPatient;
