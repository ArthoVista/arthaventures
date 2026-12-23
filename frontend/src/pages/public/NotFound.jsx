
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-container">

        <div className="not-found-visual">
          <span className="not-found-orbit orbit-one"></span>
          <span className="not-found-orbit orbit-two"></span>

          <div className="not-found-number">
            4<span>0</span>4
          </div>

          <div className="not-found-floating floating-one">?</div>
          <div className="not-found-floating floating-two">!</div>
        </div>

        <div className="not-found-content">
          <span className="not-found-label">
            PAGE NOT FOUND
          </span>

          <h1>
            Looks like you've taken a <span>wrong turn.</span>
          </h1>

          <p>
            The page you're looking for may have moved, been removed,
            or never existed. Don't worry, your next step is just
            around the corner.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="not-found-home">
              Back to Home <span>→</span>
            </Link>

            <Link to="/services" className="not-found-services">
              Explore Our Services
            </Link>
          </div>

          <div className="not-found-bottom">
            <span>ARTHA VENTURES</span>
            <span>Let's get your business moving forward.</span>
          </div>
        </div>

      </div>
    </main>
  );
}
