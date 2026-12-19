import { useState, useEffect } from "react";
import books from "../data/books";
import BookCard from "../components/BookCard";

function Books() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <section className="page-section">
      <div className="section-heading">
        <span className="hero-label">OUR COLLECTION</span>
        <h1>Explore Our Books</h1>
        <p>Temukan buku yang sesuai dengan minat dan kebutuhanmu.</p>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p>Buku tidak ditemukan.</p>
        )}
      </div>
    </section>
  );
}

export default Books;