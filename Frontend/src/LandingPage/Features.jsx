export default function Features() {
  return (
    <>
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
    </>
  );
}
