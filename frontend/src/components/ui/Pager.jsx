// Paging under the 20-per-page tables of users (decided 5 Dec 2026) and the doctor's patients (no
// board): "Showing 1–20 of 57" with quiet Previous and Next buttons. Hidden when all fits on one page.
export default function Pager({ page, pageSize, total, onPage }) {
  if (total <= pageSize) return null;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <div className="row pager">
      <span className="mu">Showing {first}–{last} of {total}</span>
      <button type="button" className="btn" onClick={() => onPage(page - 1)} disabled={page === 1}>Previous</button>
      <button type="button" className="btn" onClick={() => onPage(page + 1)} disabled={last >= total}>Next</button>
    </div>
  );
}
