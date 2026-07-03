// Форматує число як валюту (наприклад, £99.99)
export const formatPrice = (value, currency = "GBP") =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

// Форматує кількість із роздільниками тисяч (наприклад, 12,345)
export const formatQuantity = (value) => {
  return new Intl.NumberFormat("en-GB").format(value);
};

// Форматує рейтинг з одним знаком після коми (наприклад, 4.0 або 4.7)
export const formatRating = (value) => {
  return new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
};