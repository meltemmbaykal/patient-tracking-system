import { TFunction } from "i18next";

export const tagMap: Record<string, string> = {
  alerji: "allergy",
  astım: "asthma",
  diyabet: "diabetes",
  epilepsi: "epilepsy",
  hipertansiyon: "hypertension",
  kalp: "heart",
  kronik: "chronic",
  migren: "migraine",
  obezite: "obesity",
  romatizma: "rheumatism",
};

export const getTagLabel = (tag: string, t: TFunction) =>
  t(`tags.${tagMap[tag]}`) || tag;

export const tagColorMap: Record<string, string> = {
  alerji: "#EF4444",
  astım: "#3B82F6",
  diyabet: "#92A57E",
  epilepsi: "#8B5CF6",
  hipertansiyon: "#740f4a",
  kalp: "#F59E0B",
  kronik: "#6B7280",
  migren: "#06B6D4",
  obezite: "#F97316",
  romatizma: "#10B981",
};

export const getTagColor = (tag: string) => tagColorMap[tag] ?? "#9CA3AF";

export const allTags = [
  "alerji",
  "astım",
  "diyabet",
  "epilepsi",
  "hipertansiyon",
  "kalp",
  "kronik",
  "migren",
  "obezite",
  "romatizma",
];
