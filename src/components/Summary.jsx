function Summary({ summary }) {
  return (
    <section className="summary-grid">
      <div className="stat-card">
        <small>Filtered Total</small>
        <strong>&#8377;{summary.total.toFixed(2)}</strong>
      </div>
      <div className="stat-card">
        <small>This Month</small>
        <strong>&#8377;{summary.monthly.toFixed(2)}</strong>
      </div>
      <div className="stat-card">
        <small>Transactions</small>
        <strong>{summary.count}</strong>
      </div>
    </section>
  );
}

export default Summary;
