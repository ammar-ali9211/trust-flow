import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientStyle.css';
import { deleteClientProfileAxiosFunction } from "../Services/ClientApi.js";

const DeleteClientProfile = () => {
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Session guard: no stored client -> login page
  useEffect(() => {
    let stored = null;
    try {
      stored = JSON.parse(sessionStorage.getItem("trustflow_client"));
    } catch {
      stored = null;
    }
    if (!stored || !stored._id) {
      navigate("/client/sign-in");
      return;
    }
    setClient(stored);
  }, [navigate]);

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    setServerMessage("");
    setServerError("");
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await deleteClientProfileAxiosFunction(client._id);
      setServerMessage(response.data.message || "Client profile deleted successfully");
      sessionStorage.removeItem("trustflow_client");
      navigate("/client");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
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
              Client Portal
            </span>
            <h3 className="fw-bold text-dark text-danger">Delete Client Profile</h3>
            {client && (
              <p className="text-muted small mb-0">
                Logged in as <strong>{client.name}</strong> ({client.email})
              </p>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleDeleteSubmit}>
            <p className="text-muted small text-center">
              This action is permanent — your profile and related data will be deleted.
            </p>

            {confirmDelete && (
              <div className="alert alert-danger text-center small" role="alert">
                Are you sure you want to permanently delete your profile? Click the button below again to confirm.
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-danger w-100 py-2 fw-bold mt-2 rounded-3 shadow-sm border-0"
            >
              {isSubmitting
                ? "Deleting..."
                : confirmDelete
                  ? "Yes, Delete My Profile Permanently"
                  : "Delete Profile Permanently"}
            </button>
            {confirmDelete && (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirmDelete(false)}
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

export default DeleteClientProfile;
