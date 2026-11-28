import React from "react";
import "./LandingStyle.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 border-top">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">
          {/* Column 1: Brand Info */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold">
              Trust
              <span className="px-2 py-1 rounded-2 ms-1 text-dark bg-brand-yellow">
                Flow
              </span>
            </h5>
            <p className="text-secondary small">
              Direct contracts, milestone escrow security, and automated
              invoices. Save 20% platform fees with total peace of mind.
            </p>
          </div>

          {/* Column 2: Platform */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold text-brand-yellow">
              Platform
            </h6>
            <p>
              <Link to="howitswork" className="text-secondary text-decoration-none">
                How It Works
              </Link>
            </p>
            <p>
              <Link to="escrowdeal" className="text-secondary text-decoration-none">
                Escrow Protection
              </Link>
            </p>
            <p>
              <Link to="freelancers" className="text-secondary text-decoration-none">
                Contract Builder
              </Link>
            </p>
            <p>
              <a href="#" className="text-secondary text-decoration-none">
                {/* Pricing & Fees */}
              </a>
            </p>
          </div>

          {/* Column 3: Stakeholders */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold text-brand-yellow">
              For Users
            </h6>
            <p>
              <Link to="freelancers" className="text-secondary text-decoration-none">
                For Freelancers
              </Link>
            </p>
            <p>
              <Link to="client" className="text-secondary text-decoration-none">
                For Clients
              </Link>
            </p>
            <p>
              <Link to="admin/dispute-resolution" className="text-secondary text-decoration-none">
                Dispute Portal
              </Link>
            </p>
            <p>
              <a href="#" className="text-secondary text-decoration-none">
                {/* Sample Invoices */}
              </a>
            </p>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold text-brand-yellow">
              Support & Legal
            </h6>
            <p>
              <Link to="support" className="text-secondary text-decoration-none">
                Help Center
              </Link>
            </p>
            <p>
              <a href="#" className="text-secondary text-decoration-none">
                Terms of Service
              </a>
            </p>
            <p>
              <a href="#" className="text-secondary text-decoration-none">
                Privacy Policy
              </a>
            </p>
            <p className="text-secondary">
              {/* <i className="bi bi-envelope-fill me-2"></i>support@trustflow.com */}
            </p>
          </div>
        </div>

        <hr className="mb-4 mt-4 text-secondary" />

        {/* Bottom Copyright Row */}
        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="text-center text-md-start text-secondary mb-0 small">
              © 2026 TrustFlow Inc. All rights reserved. Built for off-platform
              escrow protection.
            </p>
          </div>

          {/* Social Links */}
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-end">
              <a href="#" className="text-light me-3 fs-5">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-light me-3 fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-light me-3 fs-5">
                <i className="bi bi-github"></i>
              </a>
              <a href="#" className="text-light fs-5">
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
