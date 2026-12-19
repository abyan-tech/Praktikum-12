import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />

      <div className="book-info">
        <span className="category">{book.category}</span>

        <h3>{book.title}</h3>
        <p>{book.author}</p>

        <div className="book-bottom">
          <span>⭐ {book.rating}</span>

          <Link to={`/books/${book.id}`}>
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookCard;