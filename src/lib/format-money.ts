type Currency = "USD" | "VND";

const moneyFormatters: Record<Currency, Intl.NumberFormat> = {
  USD: new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }),
  VND: new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
};

export function formatMoney(amount: number, currency: Currency): string {
  return moneyFormatters[currency].format(amount);
}