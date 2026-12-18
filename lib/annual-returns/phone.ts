// E.164 normalisation, Nigerian numbers first. Shared client + server.
export function normalizePhoneE164(input: string): string | null {
  const raw = input.trim().replace(/[\s().-]/g, "");
  let digits = raw.replace(/^\+/, "").replace(/\D/g, "");
  if (raw.startsWith("0") && digits.length === 11) digits = "234" + digits.slice(1);
  else if (digits.length === 10 && /^[789]/.test(digits)) digits = "234" + digits;
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  if (digits.startsWith("234") && !/^234[789]\d{9}$/.test(digits)) return null;
  return "+" + digits;
}
