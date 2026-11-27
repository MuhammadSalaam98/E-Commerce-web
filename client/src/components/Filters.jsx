export default function Filters({ search, category, sort, onSearch, onCategory, onSort }) {
  return (
    <div className="filters">
      <input
        value={search}
        onChange={event => onSearch(event.target.value)}
        placeholder="Search products"
      />
      <select value={category} onChange={event => onCategory(event.target.value)}>
        <option value="all">All categories</option>
        <option value="Audio">Audio</option>
        <option value="Accessories">Accessories</option>
        <option value="Home">Home</option>
      </select>
      <select value={sort} onChange={event => onSort(event.target.value)}>
        <option value="default">Sort: Featured</option>
        <option value="low">Price: Low to high</option>
        <option value="high">Price: High to low</option>
      </select>
    </div>
  );
}
