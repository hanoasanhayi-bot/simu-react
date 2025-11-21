export default function Pagination(props) {
  const pages = Math.ceil(props.total / props.perPage);

  return (
    <div className="pagination">
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          className={`pagination-btn ${props.currentPage === i + 1 ? "active" : ""}`}
          onClick={() => props.setCurrentPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

