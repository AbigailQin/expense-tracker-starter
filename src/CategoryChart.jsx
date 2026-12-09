import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { categories } from "./categories";

const COLORS = [
  "#4e79a7",
  "#f28e2b",
  "#e15759",
  "#76b7b2",
  "#59a14f",
  "#edc948",
  "#b07aa1",
  "#ff9da7",
];

const formatMoney = (value) =>
  `$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

// Colors follow the shared category list, so a category keeps its color
// no matter how the amounts re-sort when transactions change.
const colorFor = (category) => {
  const index = categories.indexOf(category);
  const slot = index === -1 ? categories.length : index;
  return COLORS[slot % COLORS.length];
};

function CategoryChart({ transactions }) {
  const totalsByCategory = transactions
    .filter(t => t.type === "expense")
    .reduce(
      (totals, t) => ({
        ...totals,
        [t.category]: (totals[t.category] ?? 0) + t.amount,
      }),
      {}
    );

  const totalExpenses = Object.values(totalsByCategory).reduce(
    (sum, amount) => sum + amount,
    0
  );

  const data = Object.entries(totalsByCategory)
    .map(([category, amount]) => ({
      name: category,
      value: amount,
      share: totalExpenses === 0 ? 0 : Math.round((amount / totalExpenses) * 100),
      fill: colorFor(category),
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="category-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="chart-empty">No expenses yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 64, bottom: 4, left: 8 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={90}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: "#f5f5f5" }}
              formatter={(value, name, item) => [
                `${formatMoney(value)} (${item.payload.share}%)`,
                name,
              ]}
            />
            <Bar dataKey="value" name="Spending" maxBarSize={28} radius={[0, 4, 4, 0]}>
              <LabelList
                dataKey="value"
                position="right"
                formatter={formatMoney}
                fontSize={12}
                fill="#555"
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default CategoryChart;
