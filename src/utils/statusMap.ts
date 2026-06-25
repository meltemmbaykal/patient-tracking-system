import { TFunction } from "i18next";

export const statusMap: Record<string, string> = {
  Bekliyor: "waiting",
  Muayenede: "examining",
  Tamamlandı: "completed",
  İptal: "cancelled",
};

export const getStatusLabel = (status: string, t: TFunction) => {
  return t(`status.${statusMap[status] ?? status}`);
};
