import { useState } from 'react'
import { categories } from './categories'
import { colorFor } from './categoryColors'
import { formatDate, formatMoney } from './format'

const typeOptions = [
  { value: "all", label: "All" },
  { value: "income", label: "Income" },
  { value: "expense", label: "Expense" },
];

function TransactionList({ transactions, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  return (
    <section className="transactions sheet">
      <div className="sheet-tabs" role="group" aria-label="Filter by category">
        <button
          type="button"
          className="tab"
          aria-pressed={filterCategory === "all"}
          onClick={() => setFilterCategory("all")}
        >
          <span className="tab-dot" aria-hidden="true" />
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            className="tab"
            style={{ "--tab-color": colorFor(cat) }}
            aria-pressed={filterCategory === cat}
            onClick={() => setFilterCategory(cat)}
          >
            <span className="tab-dot" aria-hidden="true" />
            {cat}
          </button>
        ))}
      </div>

      <div className="section-head">
        <h2>Transactions</h2>
        <div className="type-toggle" role="group" aria-label="Filter by type">
          {typeOptions.map(opt => (
            <button
              key={opt.value}
              type="button"
              aria-pressed={filterType === opt.value}
              onClick={() => setFilterType(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Description</th>
              <th scope="col">Category</th>
              <th scope="col" className="amount-col">Amount</th>
              <th scope="col"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td className="date-col">{formatDate(t.date)}</td>
                <td className="description-col">{t.description}</td>
                <td>
                  <span
                    className="category-tag"
                    style={{ "--chip-color": colorFor(t.category) }}
                  >
                    {t.category}
                  </span>
                </td>
                <td className={`amount-col ${t.type === "income" ? "income-amount" : "expense-amount"}`}>
                  {t.type === "income" ? "+" : "-"}{formatMoney(t.amount)}
                </td>
                <td className="actions-col">
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => {
                      if (window.confirm(`Delete "${t.description}"?`)) {
                        onDelete(t.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TransactionList;
