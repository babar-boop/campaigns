import {
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  type CountryCode,
  type Examples,
} from "libphonenumber-js/max";
import mobileExamples from "libphonenumber-js/examples.mobile.json";

export type { CountryCode };

export interface CountryOption {
  code: CountryCode;
  name: string;
  dialCode: string;
}

const EXTRA_NAMES: Partial<Record<CountryCode, string>> = {
  AC: "Ascension Island",
  TA: "Tristan da Cunha",
  XK: "Kosovo",
};

const PREFERRED_COUNTRIES: CountryCode[] = [
  "AE",
  "SA",
  "GB",
  "IN",
  "PK",
  "US",
  "QA",
  "KW",
  "BH",
  "OM",
];

const TIMEZONE_TO_COUNTRY: Record<string, CountryCode> = {
  "Asia/Dubai": "AE",
  "Asia/Riyadh": "SA",
  "Asia/Karachi": "PK",
  "Asia/Kolkata": "IN",
  "Asia/Calcutta": "IN",
  "Asia/Qatar": "QA",
  "Asia/Kuwait": "KW",
  "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM",
  "Europe/London": "GB",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "Asia/Dhaka": "BD",
  "Africa/Cairo": "EG",
  "Asia/Amman": "JO",
  "Asia/Beirut": "LB",
  "Europe/Paris": "FR",
  "Europe/Berlin": "DE",
  "Europe/Madrid": "ES",
  "Europe/Rome": "IT",
  "Europe/Moscow": "RU",
  "Asia/Singapore": "SG",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
};

let regionDisplay: Intl.DisplayNames | null = null;
try {
  regionDisplay = new Intl.DisplayNames(["en"], { type: "region" });
} catch {
  regionDisplay = null;
}

export function getCountryName(code: CountryCode): string {
  if (EXTRA_NAMES[code]) return EXTRA_NAMES[code] as string;
  try {
    return regionDisplay?.of(code) || code;
  } catch {
    return code;
  }
}

const VALID_COUNTRY_SET = new Set<string>(getCountries());

const preferredSet = new Set<string>(PREFERRED_COUNTRIES);

const allMapped: CountryOption[] = getCountries().map((code) => ({
  code,
  name: getCountryName(code),
  dialCode: `+${getCountryCallingCode(code)}`,
}));

const preferredList = PREFERRED_COUNTRIES.map((code) =>
  allMapped.find((c) => c.code === code)
).filter((c): c is CountryOption => Boolean(c));

const restList = allMapped
  .filter((c) => !preferredSet.has(c.code))
  .sort((a, b) => a.name.localeCompare(b.name));

export const ALL_COUNTRIES: CountryOption[] = [...preferredList, ...restList];

export function getCountryOption(code: CountryCode): CountryOption {
  return (
    ALL_COUNTRIES.find((c) => c.code === code) ?? {
      code: "AE",
      name: "United Arab Emirates",
      dialCode: "+971",
    }
  );
}

export function getPhonePlaceholder(code: CountryCode): string {
  try {
    const example = getExampleNumber(code, mobileExamples as Examples);
    if (example) {
      return example.formatNational();
    }
  } catch {
    // Fallback below
  }
  return "Mobile number";
}

export function getMaxPhoneDigits(code: CountryCode, currentDigits = ""): number {
  let baseLen = 10;
  try {
    const example = getExampleNumber(code, mobileExamples as Examples);
    if (example?.nationalNumber) {
      baseLen = example.nationalNumber.length;
    }
  } catch {
    baseLen = 12;
  }
  const hasLeadingZero = currentDigits.startsWith("0");
  return Math.min(15, Math.max(7, baseLen + (hasLeadingZero ? 1 : 0)));
}

export function validatePhoneForCountry(
  rawPhone: string,
  country: CountryCode
): { valid: true; e164: string; detectedCountry?: CountryCode } | { valid: false; error: string } {
  const trimmed = rawPhone.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter your WhatsApp / mobile number." };
  }

  if (trimmed.startsWith("+")) {
    const parsedGlobal = parsePhoneNumberFromString(trimmed);
    if (parsedGlobal && parsedGlobal.isValid()) {
      return {
        valid: true,
        e164: parsedGlobal.number,
        detectedCountry: parsedGlobal.country,
      };
    }
  }

  if (isValidPhoneNumber(trimmed, country)) {
    const parsed = parsePhoneNumberFromString(trimmed, country);
    if (parsed && parsed.isValid()) {
      return {
        valid: true,
        e164: parsed.number,
        detectedCountry: parsed.country ?? country,
      };
    }
  }

  const countryName = getCountryName(country);
  const example = getPhonePlaceholder(country);
  return {
    valid: false,
    error: `Please enter a valid ${countryName} mobile number (e.g. ${example}).`,
  };
}

export function getTimezoneCountryGuess(): CountryCode | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_COUNTRY[tz]) {
      return TIMEZONE_TO_COUNTRY[tz];
    }
  } catch {
    // Ignore
  }
  return null;
}

let geoPromise: Promise<CountryCode> | null = null;

/**
 * Detects the visitor's country once per session using ipwho.is, falling back
 * to ipapi.co and local timezone mapping, defaulting to AE if unknown.
 */
export function detectUserCountry(): Promise<CountryCode> {
  if (geoPromise) return geoPromise;

  geoPromise = (async () => {
    const tryEndpoint = async (url: string): Promise<CountryCode | null> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) return null;
        const data = (await res.json()) as {
          success?: boolean;
          country_code?: string;
        };
        if (data?.success === false) return null;
        const iso = data?.country_code?.trim().toUpperCase();
        if (iso && VALID_COUNTRY_SET.has(iso)) {
          return iso as CountryCode;
        }
      } catch {
        // Ignore network/abort errors
      } finally {
        clearTimeout(timer);
      }
      return null;
    };

    const fromIpWho = await tryEndpoint("https://ipwho.is/");
    if (fromIpWho) return fromIpWho;

    const fromIpApi = await tryEndpoint("https://ipapi.co/json/");
    if (fromIpApi) return fromIpApi;

    return getTimezoneCountryGuess() ?? "AE";
  })();

  return geoPromise;
}

