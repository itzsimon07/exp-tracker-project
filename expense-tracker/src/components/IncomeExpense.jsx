export default function IncomeExpense({ income, expense }) {
  return (
    <div className="summary">
      <div className="card income">
        <h3>Income</h3>
        <p>₹{income.toFixed(2)}</p>
      </div>

      <div className="card expense">
        <h3>Expense</h3>
        <p>₹{expense.toFixed(2)}</p>
      </div>
    </div>
  );
}