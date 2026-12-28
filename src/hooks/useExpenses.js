import { useMemo, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

const INITIAL_EXPENSES = [
  { id: 1, title: "Cloud Hosting (AWS)", amount: 450, category: "Utilities", date: "2026-12-20", recurring: true },
  { id: 2, title: "Groceries", amount: 1250, category: "Food", date: "2026-12-22", recurring: false },
  { id: 3, title: "Metro Pass", amount: 600, category: "Transport", date: "2026-12-24", recurring: true },
  { id: 4, title: "React Course Book", amount: 899, category: "Education", date: "2026-12-26", recurring: false },
];

export function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage("expenses_v1", INITIAL_EXPENSES);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");

  function addExpense(entry) {
    setExpenses((prev) => [{ id: Date.now(), ...entry }, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleRecurring(id) {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, recurring: !item.recurring } : item
      )
    );
  }

  const filteredExpenses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = expenses.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
        return false;
      }
      if (startDate && item.date < startDate) return false;
      if (endDate && item.date > endDate) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "amount-desc") return b.amount - a.amount;
      if (sortBy === "amount-asc") return a.amount - b.amount;
      if (sortBy === "category") return a.category.localeCompare(b.category);
      if (sortBy === "date-asc") return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });
  }, [expenses, search, category, startDate, endDate, sortBy]);

  const summary = useMemo(() => {
    const total = filteredExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthly = expenses
      .filter((e) => e.date.startsWith(currentMonth))
      .reduce((sum, e) => sum + Number(e.amount), 0);
    return {
      total,
      monthly,
      count: filteredExpenses.length,
    };
  }, [filteredExpenses, expenses]);

  return {
    expenses: filteredExpenses,
    summary,
    filters: { search, category, startDate, endDate, sortBy },
    setSearch,
    setCategory,
    setStartDate,
    setEndDate,
    setSortBy,
    addExpense,
    deleteExpense,
    toggleRecurring,
  };
}
