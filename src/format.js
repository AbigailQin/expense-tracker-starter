const formatMoney = (value) => {
  const rounded = Math.round(value * 100) / 100;
  const digits = Math.abs(rounded).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return rounded < 0 ? `-$${digits}` : `$${digits}`;
};

const formatDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export { formatMoney, formatDate };
