const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number, includeCurrency = true): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  const persian = toPersianDigits(formatted);
  return includeCurrency ? `${persian} تومان` : persian;
}

export function formatPercent(percent: number): string {
  return `${toPersianDigits(percent)}٪`;
}

export function formatRating(rating: number): string {
  return toPersianDigits(rating.toFixed(1));
}
