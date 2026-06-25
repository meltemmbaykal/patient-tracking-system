import { useEffect, useState } from "react";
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
} from "@mui/material";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

import { Patient } from "../types/Patient";
import { EditPatientProps } from "../types/EditPatientProps";

import { getStatusLabel } from "../utils/statusMap";
import { getPriorityLabel } from "../utils/priority";
import { getDepartmentLabel } from "../utils/departmentMap";
import { getTagLabel, getTagColor, allTags } from "../utils/tagMap";
import BooleanField from "./BooleanField";

const EditPatient = ({
  open,
  patient,
  departments,
  statuses,
  priorities,
  onClose,
  onSave,
}: EditPatientProps) => {
  const { t } = useTranslation();
  const [form, setForm] = useState<Patient | null>(null);

  useEffect(() => {
    setForm(patient);
  }, [patient]);

  const handleChange = (field: keyof Patient, value: string) => {
    if (!form) return;

    setForm({
      ...form,
      [field]: value,
    });
  };

  const handleTagToggle = (tag: string) => {
    if (!form) return;

    const currentTags = form.tags ?? [];

    const tags = currentTags.includes(tag)
      ? currentTags.filter((t) => t !== tag)
      : [...currentTags, tag];

    setForm({
      ...form,
      tags,
    });
  };
  if (!form) return null;
  return (
    <Dialog
      open={open}
      onClose={onClose}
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
        {t("editPatient")}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#1976d2",
              textAlign: "center",
              marginBottom: "24px",
              letterSpacing: "0.5px",
            }}
          >
            {form.fullName}
          </h1>
          <FormControl fullWidth>
            <InputLabel>{t("table.department")}</InputLabel>
            <Select
              label={t("table.department")}
              value={form.department}
              onChange={(e) => handleChange("department", e.target.value)}
            >
              {departments?.map((department) => (
                <MenuItem key={department} value={department}>
                  {getDepartmentLabel(department, t)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>{t("table.status")}</InputLabel>
            <Select
              label={t("table.status")}
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
            >
              {statuses?.map((status) => (
                <MenuItem key={status} value={status}>
                  {getStatusLabel(status, t)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>{t("table.priority")}</InputLabel>
            <Select
              label={t("table.priority")}
              value={form.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
            >
              {priorities?.map((priority) => (
                <MenuItem key={priority} value={priority}>
                  {getPriorityLabel(priority, t)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <BooleanField
            label={t("table.isInsured")}
            value={form?.isInsured || false}
            onChange={(value) =>
              setForm({
                ...form,
                isInsured: value,
              })
            }
          />

          <BooleanField
            label={t("table.isFollowUp")}
            value={form.isFollowUp}
            onChange={(value) =>
              setForm({
                ...form,
                isFollowUp: value,
              })
            }
          />

          <BooleanField
            label={t("table.isVaccinated")}
            value={form.isVaccinated}
            onChange={(value) =>
              setForm({
                ...form,
                isVaccinated: value,
              })
            }
          />
          <Stack spacing={1}>
            <Typography
              sx={{
                fontWeight: 500,
              }}
            >
              {t("table.tags")}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                flexWrap: "wrap",
                gap: 1,
              }}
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
                      backgroundColor: selected ? getTagColor(tag) : "grey.200",

                      borderColor: selected ? getTagColor(tag) : "grey.400",

                      color: selected ? "#fff" : "text.secondary",

                      fontWeight: 500,

                      "&:hover": {
                        backgroundColor: selected
                          ? getTagColor(tag)
                          : "grey.300",
                      },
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

      <DialogActions
        sx={{
          mb: 1,
        }}
      >
        <Button onClick={onClose}>{t("cancel")}</Button>
        <Button variant="contained" onClick={() => form && onSave(form)}>
          {t("save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditPatient;
