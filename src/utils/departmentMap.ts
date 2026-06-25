import { TFunction } from "i18next";

export const departmentMap: Record<string, string> = {
  Nöroloji: "neurology",
  Dahiliye: "internalMedicine",
  Kardiyoloji: "cardiology",
  Ortopedi: "orthopedics",
  Pediatri: "pediatrics",
};

export const getDepartmentLabel = (department: string, t: TFunction) => {
  const key = departmentMap[department];

  return key ? t(`departments.${key}`) : department;
};
