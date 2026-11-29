export function normalizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  if (!value.trim().startsWith('+') && (digits.length === 10 || digits.length === 11)) return `55${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return '';
}
