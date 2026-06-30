export const CONTACT_SERVICE_OPTIONS = {
  sistema: "Sistema de gestão",
  site: "Site profissional",
  integrado: "Site e sistema juntos",
  outro: "Outro",
} as const;

export type ContactService = keyof typeof CONTACT_SERVICE_OPTIONS;

const SERVICE_VALUES = new Set<string>(Object.keys(CONTACT_SERVICE_OPTIONS));

export function normalizeContactService(value: unknown): ContactService | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const normalized = value.trim().toLowerCase();
  return SERVICE_VALUES.has(normalized) ? (normalized as ContactService) : null;
}

export function getContactServiceLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  return CONTACT_SERVICE_OPTIONS[value as ContactService] ?? value;
}
