import { useFormInput } from "../hooks/useFormInput";

const CATEGORIES = ["Food", "Transport", "Utilities", "Education", "Entertainment", "Other"];

function ExpenseForm({ onAdd }) {
  const { values, handleChange, resetForm } = useFormInput({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
    recurring: false,
  });

  function handleSubmit(e) {
    e.preventDefault();
    const amountNum = Number(values.amount);
    if (!values.title.trim() || !amountNum || amountNum <= 0) return;

    onAdd({
      title: values.title.trim(),
      amount: amountNum,
      category: values.category,
      date: values.date,
      recurring: values.recurring,
    });
    resetForm();
  }

  return (
    <form className="card expense-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>
      <div className="form-grid">
        <input
          type="text"
          name="title"
          placeholder="Expense title *"
          value={values.title}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="amount"
          min="1"
          step="0.01"
          placeholder="Amount (₹) *"
          value={values.amount}
          onChange={handleChange}
          required
        />
        <select name="category" value={values.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="date"
          name="date"
          value={values.date}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-footer">
        <label className="checkbox-lbl">
          <input
            type="checkbox"
            name="recurring"
            checked={values.recurring}
            onChange={handleChange}
          />
          Recurring monthly expense
        </label>
        <button type="submit" className="btn btn-primary">Add Expense</button>
      </div>
    </form>
  );
}

export default ExpenseForm;
