import { categories } from "./categories";

// One colour per category, indexed by the shared category list, so a category
// keeps the same colour in the chart, the filter tabs, and the table chips.
export const CATEGORY_COLORS = [
  "#f26a3d", // food — tangerine
  "#5b4bd6", // housing — violet
  "#12a594", // utilities — teal
  "#e3ae2e", // transport — mustard
  "#d6508e", // entertainment — rose
  "#3f9a4e", // salary — leaf
  "#6b7690", // other — slate
];

const colorFor = (category) => {
  const index = categories.indexOf(category);
  const slot = index === -1 ? categories.length : index;
  return CATEGORY_COLORS[slot % CATEGORY_COLORS.length];
};

export { colorFor };
