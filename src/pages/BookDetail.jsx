import { useParams, useNavigate } from "react-router-dom";
import books from "../data/books";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    return (
      <section className="page-section">
        <h1>Buku tidak ditemukan</h1>
        <button onClick={() => navigate("/books")}>
          Kembali ke Books
        </button>
      </section>
    );
  }

  return (
    <section className="detail-container">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Go Back
      </button>

      <div className="detail-content">
        <img src={book.image} alt={book.title} />

        <div className="detail-info">
          <span className="category">{book.category}</span>

          <h1>{book.title}</h1>

          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Published:</strong> {book.year}</p>
          <p><strong>Rating:</strong> ⭐ {book.rating}</p>

          <h3>Description</h3>
          <p>{book.description}</p>
        </div>
      </div>
    </section>
  );
}

export default BookDetail;