export default function Pagination({ total, livreParPage, page, setPage }) {
  const pages = Math.ceil(total / livreParPage);

  return (
    <div>
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{ margin: "5px", fontWeight: page === i+1 ? "bold" : "" }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
