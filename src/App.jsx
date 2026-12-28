import { useExpenses } from "./hooks/useExpenses";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import Summary from "./components/Summary";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const {
    expenses,
    summary,
    filters,
    setSearch,
    setCategory,
    setStartDate,
    setEndDate,
    setSortBy,
    addExpense,
    deleteExpense,
    toggleRecurring,
  } = useExpenses();

  return (
    <main className="container">
      <header className="header">
        <h1>Personal Expense Tracker</h1>
        <p>Custom React Hooks (useLocalStorage, useFormInput, useExpenses)</p>
      </header>

      <Summary summary={summary} />
      <ExpenseForm onAdd={addExpense} />
      <Filters
        filters={filters}
        onSearch={setSearch}
        onCategory={setCategory}
        onStartDate={setStartDate}
        onEndDate={setEndDate}
        onSort={setSortBy}
      />
      <ExpenseList
        expenses={expenses}
        onDelete={deleteExpense}
        onToggleRecurring={toggleRecurring}
      />
    </main>
  );
}

export default App;
