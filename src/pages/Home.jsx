import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">WELCOME TO BOOKSPACE</span>

        <h1>
          Expand Your Mind,
          <br />
          <span>One Book at a Time.</span>
        </h1>

        <p>
          Temukan berbagai buku pilihan yang dapat membantu
          meningkatkan pengetahuan, produktivitas, dan
          pengembangan diri.
        </p>

        <Link to="/books" className="primary-btn">
          Explore Books →
        </Link>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
          alt="Library"
        />
      </div>
    </section>
  );
}

export default Home;