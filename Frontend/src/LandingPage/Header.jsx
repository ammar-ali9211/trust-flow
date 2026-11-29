import "./LandingStyle.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top py-3">
      <div className="container">
        {/* Brand Logo - waisa hi */}
        <Link to="/" className="navbar-brand fw-bold fs-3 text-dark">
          Trust
          <span className="px-2 py-1 rounded-2 ms-1 fs-4 text-dark bg-brand-yellow">
            Flow
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#fiverrNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar */}
        <div className="collapse navbar-collapse" id="fiverrNavbar">
          {/* Search Bar - design wahi, submit par page reload nahi hoga */}
          <form
            className="d-flex mx-auto my-2 my-lg-0 col-12 col-lg-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="input-group">
              <input
                type="text"
                className="form-control border-secondary-subtle"
                placeholder="What service or contract do you need?"
                aria-label="Search"
              />

              <button
                className="btn fw-bold text-dark border-0 px-3 bg-brand-yellow"
                type="submit"
              >
                <i className="bi bi-search"></i> Search
              </button>
            </div>
          </form>

          {/* Right Side Links */}
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            {/* How It Works */}
            <li className="nav-item">
              <Link
                to="/howitswork"
                className="nav-link fw-semibold text-secondary"
              >
                How It Works
              </Link>
            </li>

            {/* Features */}
            <li className="nav-item">
              <Link
                to="/features"
                className="nav-link fw-semibold text-secondary"
              >
                Features
              </Link>
            </li>
          </ul>

          {/* Client Button - Client login/register page */}
          <Link
            to="/client"
            className="btn fw-bold text-dark px-4 py-2 ms-3 shadow-sm border-0 bg-brand-yellow d-inline-flex align-items-center gap-2 hover-shadow"
          >
            <span>Client</span>
          </Link>

          {/* Seller Button - Freelancer login/register page */}
          <Link
            to="/freelancers"
            className="btn btn-outline-dark fw-bold px-4 py-2 ms-2 shadow-sm d-inline-flex align-items-center gap-2"
          >
            <span>Seller</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
