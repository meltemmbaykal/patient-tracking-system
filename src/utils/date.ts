import i18n from "../i18n";

export const formatDate = (value: string | Date | null | undefined) => {
  if (!value) return "";

  const locale = i18n.language === "tr" ? "tr-TR" : "en-US";

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
};
