import { Link } from 'react-router-dom';
import './LandingStyle.css';

const HeroSection = () => {
  return (
    <>
      {/* Hero Carousel */}
      <div
        id="heroCarousel"
        className="carousel slide border-bottom"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators carousel-indicators-custom">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active bg-warning"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
            className="bg-warning"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
            className="bg-warning"
            aria-label="Slide 3"
          ></button>
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active position-relative carousel-item-custom">
    
            <img
              src="pic1.avif"
              className="position-absolute top-0 start-0 w-100 h-100 carousel-bg-img"
              
              alt="Direct Deals"
            />
            <div className="container position-relative text-center mt-5 py-5 hero-content-layer">
              <span className="badge text-dark border border-warning px-3 py-2 rounded-pill fw-bold mb-3 fs-6 bg-brand-light-yellow">
                ⚡ Save 20% Platform Fees
              </span>
              <h1 className="display-4 fw-bold text-white mb-3">
                Secure Direct Client Deals <br />
                <span className="px-3 rounded-2 display-5 fw-bold d-inline-block mt-2 text-dark bg-brand-yellow">
                  Without 20% Cuts
                </span>
              </h1>
              <p className="lead text-light mx-auto mb-4 hero-lead-text">
                Bring your direct clients from LinkedIn, Twitter, or email.
                Create scope-locked contracts, get milestone escrow security,
                and keep 98% of your money.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link
                  to="freelancers/contract-builder"
                  className="btn btn-lg px-4 fw-bold text-dark rounded-3 shadow-sm border-0 bg-brand-yellow"
                >
                  Create Free Contract
                </Link>
{/*                 <a
                  href="#"
                  className="btn btn-outline-light btn-lg px-4 fw-bold rounded-3"
                >
                  Watch Demo
                </a> */}
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item position-relative carousel-item-custom">
            <img
              src="pic2.jpg"
              className="position-absolute top-0 start-0 w-100 h-100 carousel-bg-img"
              alt="Escrow Protection"
            />
            <div className="container position-relative text-center py-5 hero-content-layer">
              <span className="badge text-dark border border-warning px-3 py-2 rounded-pill fw-bold mb-3 fs-6 bg-brand-light-yellow">
                🛡️ 100% Escrow Protection
              </span>
              <h1 className="display-4 fw-bold text-white mb-3">
                Work With Complete Peace of Mind <br />
                <span className="px-3 rounded-2 display-5 fw-bold d-inline-block mt-2 text-dark bg-brand-yellow">
                  Funds Locked Before Work
                </span>
              </h1>
              <p className="lead text-light mx-auto mb-4 hero-lead-text">
                Never worry about unpaid invoices or scope creep. Clients deposit
                milestone payments into secure escrow before you start working.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link
                  to="client/escrow-deposit"
                  className="btn btn-lg px-4 fw-bold text-dark rounded-3 shadow-sm border-0 bg-brand-yellow"
                >
                  Start Escrow Deal
                </Link>
{/*                 <a
                  href="#"
                  className="btn btn-outline-light btn-lg px-4 fw-bold rounded-3"
                >
                  How Escrow Works
                </a> */}
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item position-relative carousel-item-custom">
            <img
              src="pic3.avif"
              className="position-absolute top-0 start-0 w-100 h-100 carousel-bg-img"
              alt="Instant Invoicing"
            />
            <div className="container position-relative text-center py-5 hero-content-layer">
              <span className="badge text-dark border border-warning px-3 py-2 rounded-pill fw-bold mb-3 fs-6 bg-brand-light-yellow">
                📄 Instant PDF Invoicing
              </span>
              <h1 className="display-4 fw-bold text-white mb-3">
                Single-Click Approvals & <br />
                <span className="px-3 rounded-2 display-5 fw-bold d-inline-block mt-2 text-dark bg-brand-yellow">
                  Automated Payouts
                </span>
              </h1>
              <p className="lead text-light mx-auto mb-4 hero-lead-text">
                Clients review submitted work, approve payouts instantly, and our
                system automatically sends compliant PDF invoices to both
                parties.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link
                  to="features"
                  className="btn btn-lg px-4 fw-bold text-dark rounded-3 shadow-sm border-0 bg-brand-yellow"
                >
                  Explore Features
                </Link>
{/*                 <a
                  href="#"
                  className="btn btn-outline-light btn-lg px-4 fw-bold rounded-3"
                >
                  View Sample Invoice
                </a> */}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev carousel-control-custom"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon bg-dark rounded-circle p-3"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next carousel-control-custom"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon bg-dark rounded-circle p-3"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>



      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            
            <h2 className="fw-bold text-dark display-6">
              Features
            </h2>
            
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 feature-icon-box">
                  <i className="bi bi-shield-check text-dark fs-3"></i>
                </div>
                <h5 className="fw-bold text-dark">Milestone Escrow</h5>
                <p className="text-secondary small mb-0">
                  Clients fund milestones before work begins. Payments are
                  locked safely in escrow until deliverables are approved.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 feature-icon-box">
                  <i className="bi bi-percent text-dark fs-3"></i>
                </div>
                <h5 className="fw-bold text-dark">Keep 98% Earnings</h5>
                <p className="text-secondary small mb-0">
                  Stop giving away 20% to traditional freelancing platforms. Pay
                  only a flat 2% fee on successful payout completions.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 feature-icon-box">
                  <i className="bi bi-file-earmark-text text-dark fs-3"></i>
                </div>
                <h5 className="fw-bold text-dark">Legal Smart Contracts</h5>
                <p className="text-secondary small mb-0">
                  Generate professional, scope-locked contract agreements in
                  under 2 minutes that protect both parties legally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>





      {/* 2. How It Works Section */}
      <section className="py-5 bg-white border-top">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark display-6">How TrustFlow Works</h2>
            <p className="text-secondary">Get paid securely in 3 simple steps</p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-bold text-dark mb-2 opacity-25">01</div>
                <h5 className="fw-bold">Create Contract</h5>
                <p className="text-secondary small">
                  Outline project milestones, scope, and deadlines, then send
                  the link to your client.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-bold text-dark mb-2 opacity-25">02</div>
                <h5 className="fw-bold">Client Deposits Funds</h5>
                <p className="text-secondary small">
                  Your client securely deposits the milestone payment into
                  escrow before you start working.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3">
                <div className="fs-1 fw-bold text-dark mb-2 opacity-25">03</div>
                <h5 className="fw-bold">Deliver & Get Paid</h5>
                <p className="text-secondary small">
                  Submit work, get instant client approval, and receive funds
                  directly with automated PDF invoices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA Banner */}
      <section className="py-5 bg-dark-custom">
        <div className="container text-center py-4">
          <h2 className="fw-bold text-white mb-3">
            Ready to Protect Your Next Deal?
          </h2>
          <p className="text-secondary mx-auto mb-4 section-desc-max-width">
            Join thousands of freelancers and agencies securing direct contracts
            without platform commission fees.
          </p>
          <Link
            to="freelancers/contract-builder"
            className="btn btn-lg px-5 fw-bold text-dark rounded-3 shadow border-0 bg-brand-yellow"
          >
            Create Your First Contract
          </Link>
        </div>
      </section>
    </>
  );
};

export default HeroSection;