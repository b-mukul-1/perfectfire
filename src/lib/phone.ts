/**
 * Indian mobile number validation, shared by the enquiry form (browser) and
 * the enquiries API (server) so both apply identical rules.
 *
 * Accepts 10-digit mobiles starting 6-9, optionally written with +91, 91,
 * 0091 or a leading 0, and with spaces or dashes. Rejects obvious fakes.
 */

const FAKE_NUMBERS = new Set(["9876543210", "9123456789", "6789012345", "9012345678"]);

export function normalizeIndianMobile(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0091")) digits = digits.slice(4);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  if (/(\d)\1{6,}/.test(digits)) return null; // 7+ identical digits in a row
  if (FAKE_NUMBERS.has(digits)) return null;

  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export const INDIAN_MOBILE_ERROR = "Enter a valid 10-digit Indian mobile number.";
