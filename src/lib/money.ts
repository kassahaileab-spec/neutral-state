import { CURRENCIES } from "@/lib/constants";

export function getCurrencyRate(code: string): number {
  const currency = CURRENCIES.find((c) => c.code === code);
  return currency?.rate ?? 1;
}

export function convertAmount(amountChf: number, currencyCode: string): number {
  return amountChf * getCurrencyRate(currencyCode);
}

const LOCALES: Record<string, string> = {
  CHF: "de-CH",
  EUR: "de-DE",
  USD: "en-US",
  GBP: "en-GB",
  JPY: "ja-JP",
};

export function formatMoney(amountChf: number, currencyCode: string): string {
  const converted = convertAmount(amountChf, currencyCode);
  const locale = LOCALES[currencyCode] ?? "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: converted % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(converted);
}