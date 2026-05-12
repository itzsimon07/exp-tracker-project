export default function TransactionList({ transactions, deleteTransaction }) {
  return (
    <>
      <h2>Transactions</h2>
      <ul className="list">
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className={transaction.amount < 0 ? "negative" : "positive"}
          >
            <span>
              {transaction.text} : ₹{Math.abs(transaction.amount).toFixed(2)}
            </span>
            <button onClick={() => deleteTransaction(transaction.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}