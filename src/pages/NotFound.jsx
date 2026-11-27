
import { Link } from "react-router-dom";
import { BookOpen, GraduationCap, Home, Search } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <div className="not-found-art" aria-hidden="true">
          <div className="not-found-orbit" />
          <span className="not-found-number">404</span>
          <div className="not-found-art-icon cap-icon">
            <GraduationCap size={34} />
          </div>
          <div className="not-found-art-icon search-icon">
            <Search size={25} />
          </div>
          <div className="not-found-art-icon book-icon">
            <BookOpen size={24} />
          </div>
          <span className="not-found-spark spark-one" />
          <span className="not-found-spark spark-two" />
          <span className="not-found-spark spark-three" />
        </div>

        <div className="not-found-copy">
          <span className="not-found-eyebrow">PAGE NOT FOUND</span>
          <h1 id="not-found-title">Looks like this page is missing.</h1>
          <p>
            The page may have moved, or the address might be incorrect. Let’s
            get you back to your dashboard.
          </p>
          <Link to="/" className="primary-btn not-found-home-link">
            <Home size={17} />
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
