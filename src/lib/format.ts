import { getLang, translate } from "./i18n";

export function formatMoney(value: number | string | null | undefined) {
  const n = Number(value ?? 0);
  return new Intl.NumberFormat(getLang() === "en" ? "en-US" : "fr-FR", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(getLang() === "en" ? "en-US" : "fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatDay(value: string | null | undefined) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(getLang() === "en" ? "en-US" : "fr-FR", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function statusLabel(value: string | null | undefined) {
  if (!value) return value ?? "—";
  return translate(`status.${value}`);
}

export function typeLabel(value: string | null | undefined) {
  if (!value) return value ?? "—";
  return translate(`type.${value}`);
}
