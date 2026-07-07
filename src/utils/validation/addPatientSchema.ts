import * as yup from "yup";

const today = new Date();
today.setHours(0, 0, 0, 0);

export const addPatientSchema = yup.object({
  fullName: yup.string().trim().required("validation.required"),
  birthDate: yup
    .string()
    .required("validation.required")
    .test(
      "min-date",
      "validation.invalidBirthDate",
      (value) => !!value && value >= "1900-01-01"
    )
    .test(
      "future-date",
      "validation.futureBirthDate",
      (value) => !!value && value <= new Date().toISOString().slice(0, 10)
    ),

  department: yup.string().required("validation.required"),

  status: yup.string().required("validation.required"),

  priority: yup.string().required("validation.required"),

  appointmentDate: yup
    .date()
    .typeError("validation.required")
    .required("validation.required")
    .min(today, "validation.invalidAppointmentDate"),

  diagnosis_tr: yup.string().nullable(),
  diagnosis_en: yup.string().nullable(),
  note_tr: yup.string().nullable(),
  note_en: yup.string().nullable(),
});
