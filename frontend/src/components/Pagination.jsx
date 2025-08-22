export default function Pagination({ page, pages, setPage }) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
      <span>{page} / {pages}</span>
      <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</button>
    </div>
  );
}
