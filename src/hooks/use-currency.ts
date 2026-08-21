import { useEffect, useState } from "react";

/**
 * Visual currency conversion only.
 * Base prices are always defined in USD; checkout keeps its own currency.
 */
type Rates = Record<string, number>;

const countryToCurrency: Record<string, string> = {
  BR: "BRL",
  US: "USD",
  MX: "MXN",
  AR: "ARS",
  CL: "CLP",
  CO: "COP",
  PE: "PEN",
  UY: "UYU",
  PY: "PYG",
  BO: "BOB",
  VE: "USD",
  EC: "USD",
  GT: "GTQ",
  CR: "CRC",
  DO: "DOP",
  PA: "USD",
  HN: "HNL",
  NI: "NIO",
  SV: "USD",
  CU: "USD",
  ES: "EUR",
  PT: "EUR",
  FR: "EUR",
  DE: "EUR",
  IT: "EUR",
  NL: "EUR",
  BE: "EUR",
  IE: "EUR",
  AT: "EUR",
  GR: "EUR",
  FI: "EUR",
  GB: "GBP",
  CA: "CAD",
  AU: "AUD",
  CH: "CHF",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  PL: "PLN",
  JP: "JPY",
};

const zeroDecimal = ["JPY", "CLP", "PYG", "COP", "ARS"];

function detectCountry(): string | null {
  if (typeof navigator === "undefined") return null;
  const langs = [navigator.language, ...(navigator.languages ?? [])];
  for (const l of langs) {
    const parts = l?.split("-");
    const region = parts?.[1]?.toUpperCase();
    if (region && countryToCurrency[region]) return region;
  }
  return null;
}

export function useCurrency() {
  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState(1);
  const [locale, setLocale] = useState("es-ES");

  useEffect(() => {
    let active = true;

    const resolve = async () => {
      let country = detectCountry();

      try {
        const geo = await fetch("https://ipapi.co/json/");
        if (geo.ok) {
          const data = (await geo.json()) as { country_code?: string };
          if (data.country_code && countryToCurrency[data.country_code]) {
            country = data.country_code;
          }
        }
      } catch {
        /* keeps the language-based fallback */
      }

      const target = (country && countryToCurrency[country]) || "USD";
      if (!active || target === "USD") return;

      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) return;
        const json = (await res.json()) as { rates?: Rates };
        const r = json.rates?.[target];
        if (active && r && r > 0) {
          setCurrency(target);
          setRate(r);
          setLocale(navigator.language || "es-ES");
        }
      } catch {
        /* stays in USD */
      }
    };

    void resolve();
    return () => {
      active = false;
    };
  }, []);

  const format = (usd: number) => {
    const value = usd * rate;
    const decimals = zeroDecimal.includes(currency) ? 0 : 2;
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value);
    } catch {
      return `$${value.toFixed(2)}`;
    }
  };

  return { format, currency, isConverted: currency !== "USD" };
}
