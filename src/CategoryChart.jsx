import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { colorFor } from "./categoryColors";
import { formatMoney } from "./format";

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
    <section className="category-chart panel">
      <div className="section-head">
        <h2>Spending by category</h2>
        {data.length > 0 && (
          <p className="chart-total">Total {formatMoney(totalExpenses)}</p>
        )}
      </div>
      {data.length === 0 ? (
        <p className="chart-empty">
          No expenses to break down yet. Add one and the categories will show
          up here.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={282}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 2, right: 50, bottom: 2, left: 0 }}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={100}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={{ fill: "#6a6580", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(32, 26, 51, 0.04)" }}
              contentStyle={{
                background: "#201a33",
                border: "none",
                borderRadius: 12,
                padding: "8px 12px",
                boxShadow: "none",
              }}
              labelStyle={{ color: "#c9c4da", fontSize: 12 }}
              itemStyle={{ color: "#ffffff", fontSize: 13, fontWeight: 600 }}
              formatter={(value, name, item) => [
                `${formatMoney(value)} (${item.payload.share}%)`,
                name,
              ]}
            />
            <Bar dataKey="value" name="Spending" maxBarSize={18} radius={[0, 6, 6, 0]}>
              <LabelList
                dataKey="value"
                position="right"
                formatter={formatMoney}
                fontSize={12}
                fill="#6a6580"
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

export default CategoryChart;
