
export default function Pagination({ page, totalPages, onPageChange }) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  function clamp(p) {
    if (p < 1) return 1;
    if (p > totalPages) return totalPages;
    return p;
  }

  const pagesToShow = (() => {
    const set = new Set([1, totalPages, page - 1, page, page + 1, page - 2, page + 2]);
    const arr = [...set].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      if (i > 0 && arr[i] - arr[i - 1] > 1) out.push(null);
      out.push(arr[i]);
    }
    return out;
  })();

  return (
    <div className="pagination">
      <button className="btn" disabled={!canPrev} onClick={() => onPageChange(1)} type="button">
        « В начало
      </button>
      <button className="btn" disabled={!canPrev} onClick={() => onPageChange(clamp(page - 1))} type="button">
        ‹ Назад
      </button>

      <div className="pages">
        {pagesToShow.map((p, idx) =>
          p === null ? (
            <span className="dots" key={`d${idx}`}>…</span>
          ) : (
            <button
              key={p}
              className={`pageBtn ${p === page ? "active" : ""}`}
              onClick={() => onPageChange(p)}
              type="button"
            >
              {p}
            </button>
          )
        )}
      </div>

      <button className="btn" disabled={!canNext} onClick={() => onPageChange(clamp(page + 1))} type="button">
        Вперёд ›
      </button>
      <button className="btn" disabled={!canNext} onClick={() => onPageChange(totalPages)} type="button">
        В конец »
      </button>
    </div>
  );
}