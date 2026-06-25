import { TFunction } from "i18next";

export const priorityMap: Record<string, string> = {
  acil: "urgent",
  normal: "normal",
};

export const getPriorityLabel = (priority: string, t: TFunction) => {
  const key = priorityMap[priority];

  return key ? t(`priority.${key}`) : priority;
};
