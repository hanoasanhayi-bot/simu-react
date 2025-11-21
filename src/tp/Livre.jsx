import LivreImg from "./LivreImg";
import LivreTitle from "./LivreTitle";
import LivrePrice from "./LivrePrice";

export default function Livre({ book }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <LivreImg />
      <LivreTitle title={book.title} author={book.author} />
      <LivrePrice rating={book.rating} />
    </div>
  );
}
