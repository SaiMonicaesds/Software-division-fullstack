export default function SearchBar({ search, setSearch, setPage }) {
  return (
    <input
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }}
      placeholder="Search products..."
      className="border p-2 w-full mb-3"
    />
  );
}
