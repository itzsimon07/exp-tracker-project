export default function Balance({ balance }) {
  return (
    <div className="card">
      <h3>Balance</h3>
      <p>₹{balance.toFixed(2)}</p>
    </div>
  );
}
