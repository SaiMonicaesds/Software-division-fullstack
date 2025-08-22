export default function CategoryFilter({ categories, categoryId, setCategoryId, setPage }) {
  return (
    <select
      value={categoryId}
      onChange={(e) => {
        setCategoryId(e.target.value);
        setPage(1);
      }}
      className="border p-2 w-full mb-3"
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>{cat.name}</option>
      ))}
    </select>
  );
}
