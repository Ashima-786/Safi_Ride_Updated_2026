export interface CountryCodeOption {
  code: string;
  label: string;
}

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: "+1", label: "US/CA (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+91", label: "IN (+91)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+65", label: "SG (+65)" },
  { code: "+971", label: "AE (+971)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+33", label: "FR (+33)" },
  { code: "+81", label: "JP (+81)" },
  { code: "+55", label: "BR (+55)" },
  { code: "+27", label: "ZA (+27)" },
];

/**
 * Formats a country dial code and national number into E.164 (e.g. +14155552671).
 * If the input already begins with '+', preserves its leading '+' and digits.
 */
export function formatE164(countryCode: string, rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (trimmed.startsWith("+")) {
    return `+${trimmed.replace(/\D/g, "")}`;
  }
  const dialDigits = countryCode.replace(/\D/g, "");
  const phoneDigits = trimmed.replace(/\D/g, "").replace(/^0+/, "");
  return `+${dialDigits}${phoneDigits}`;
}

/** Validates an international phone number (7 to 15 digits per ITU-T E.164). */
export function isValidInternationalPhone(rawPhone: string): boolean {
  const digits = rawPhone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}
