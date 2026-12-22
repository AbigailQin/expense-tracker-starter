import { formatMoney } from "./format";

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <section className="summary" aria-label="Balance summary">
      <div className="balance-block">
        <p className="summary-label">Balance</p>
        <p className="balance-amount">{formatMoney(balance)}</p>
      </div>

      <div className="flow-chips">
        <div className="flow-chip flow-income">
          <p className="flow-label">
            <span className="flow-dot" aria-hidden="true" />
            Income
          </p>
          <p className="flow-value income-amount">{formatMoney(totalIncome)}</p>
        </div>
        <div className="flow-chip flow-expense">
          <p className="flow-label">
            <span className="flow-dot" aria-hidden="true" />
            Expenses
          </p>
          <p className="flow-value expense-amount">{formatMoney(totalExpenses)}</p>
        </div>
      </div>
    </section>
  );
}

export default Summary;
