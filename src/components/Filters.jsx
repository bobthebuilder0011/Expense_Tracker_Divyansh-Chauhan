function Filters({
  filters,
  onSearch,
  onCategory,
  onStartDate,
  onEndDate,
  onSort,
}) {
  return (
    <section className="card filters-bar">
      <input
        type="search"
        placeholder="Search expenses..."
        value={filters.search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select value={filters.category} onChange={(e) => onCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Utilities">Utilities</option>
        <option value="Education">Education</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>
      <input type="date" value={filters.startDate} onChange={(e) => onStartDate(e.target.value)} title="From date" />
      <input type="date" value={filters.endDate} onChange={(e) => onEndDate(e.target.value)} title="To date" />
      <select value={filters.sortBy} onChange={(e) => onSort(e.target.value)}>
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="amount-desc">Highest Amount</option>
        <option value="amount-asc">Lowest Amount</option>
        <option value="category">Category (A-Z)</option>
      </select>
    </section>
  );
}

export default Filters;
