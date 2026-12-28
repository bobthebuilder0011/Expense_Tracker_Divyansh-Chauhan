function ExpenseList({ expenses, onDelete, onToggleRecurring }) {
  if (expenses.length === 0) {
    return (
      <section className="card">
        <p className="empty-msg">No expenses match your filters.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Expenses</h2>
      <ul className="expense-list">
        {expenses.map((item) => (
          <li key={item.id} className="expense-item">
            <div className="expense-main">
              <strong>{item.title}</strong>
              <div className="expense-meta">
                <span className="cat-pill">{item.category}</span>
                <span>{item.date}</span>
                {item.recurring && <span className="rec-pill">Recurring</span>}
              </div>
            </div>
            <div className="expense-actions">
              <span className="amount">&#8377;{Number(item.amount).toFixed(2)}</span>
              <button
                type="button"
                onClick={() => onToggleRecurring(item.id)}
                className="btn btn-secondary"
              >
                {item.recurring ? "Unmark" : "Recurring"}
              </button>
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ExpenseList;
