export const PHONE_MAX_LENGTH = 10;

// Common props for the phone input: digits only, up to 10, Ukrainian format hint
export const phoneInputProps = {
  type: 'tel',
  inputMode: 'numeric',
  pattern: `\\d{1,${PHONE_MAX_LENGTH}}`,
  placeholder: '+38 0XXXXXXXXX',
  title: 'Лише цифри, не більше 10. Наприклад, 0671234567',
};

// Keeps digits only, drops a leading +38 country code and cuts to 10.
// Used while typing/pasting and for numbers saved earlier in another format,
// e.g. "+38 (067) 123-45-67" -> "0671234567"
export function normalizePhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('38')) digits = digits.slice(2);
  return digits.slice(0, PHONE_MAX_LENGTH);
}
