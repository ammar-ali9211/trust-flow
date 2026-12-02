import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { deleteFreelancerProfileAxiosFunction } from "../Services/FreelancerApi.js";

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const DeleteFreelancerProfile = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [freelancerName, setFreelancerName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }
    setFreelancerName(session.name || "");
  }, [navigate]);

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();

    // Pehli click sirf confirm karti hai, doosri click delete karti hai
    if (!confirming) {
      setConfirming(true);
      return;
    }

    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      // Backend route: DELETE /freelancer/delete/:freelancerId
      const response = await deleteFreelancerProfileAxiosFunction(session._id);

      setServerMessage(response.data.message || "Freelancer profile deleted successfully");
      sessionStorage.removeItem("trustflow_freelancer");
      navigate("/freelancers");
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while deleting profile");
      setConfirming(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <div className="col-12 col-md-10 col-lg-6">
        <div className="card shadow border-0 p-4 rounded-3">

          {/* Header */}
          <div className="text-center mb-4">
            <span className="badge text-dark mb-2 px-3 py-2 rounded-pill fw-bold bg-brand-yellow">
              Freelancer Portal
            </span>
            <h3 className="fw-bold text-dark text-danger">Delete Freelancer Profile</h3>
            {freelancerName && (
              <p className="text-muted small mt-2">
                Logged in as: <span className="fw-semibold text-dark">{freelancerName}</span>
              </p>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleDeleteSubmit}>
            <p className="text-muted small text-center">
              This action is permanent — your profile, contracts and withdrawals will be deleted.
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-danger w-100 py-2 fw-bold mt-2 rounded-3 shadow-sm border-0"
            >
              {isSubmitting
                ? "Deleting..."
                : confirming
                  ? "Yes, Delete My Profile Permanently"
                  : "Delete Profile Permanently"}
            </button>

            {confirming && (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirming(false)}
                className="btn btn-outline-dark w-100 py-2 fw-bold mt-2 rounded-3"
              >
                Cancel
              </button>
            )}
          </form>

          {/* Feedbacks */}
          {serverMessage && (
            <div className="alert alert-success mt-3 py-2 text-center small" role="alert">
              {serverMessage}
            </div>
          )}
          {serverError && (
            <div className="alert alert-danger mt-3 py-2 text-center small" role="alert">
              {serverError}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DeleteFreelancerProfile;
