import { AppConfig } from "./AppConfig.js";

const digits = AppConfig.phoneNumber.replace(/\D/g, "");

export const telHref = `tel:+${digits}`;
export const mailHref = `mailto:${AppConfig.email}`;

export const whatsappHref = (message: string) =>
  `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;

export const GENERAL_MESSAGE = `Hello ${AppConfig.name}, I want to book a taxi.`;

/** Builds "Label: value" lines, skipping empty values. */
export function buildMessage(title: string, fields: [string, string][]) {
  const lines = fields.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  return [`Hello ${AppConfig.name}, ${title}`, "", ...lines].join("\n");
}

export function openWhatsApp(message: string) {
  const link = document.createElement("a");
  link.href = whatsappHref(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
}

/** Indian mobile number: 10 digits starting 6-9, optional +91 / 0 prefix. */
export const isValidMobile = (value: string) =>
  /^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));

/** Today as yyyy-mm-dd in the visitor's time zone, for date inputs. */
export function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}
