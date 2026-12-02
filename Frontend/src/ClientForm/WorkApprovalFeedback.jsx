import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getClientContractsAxiosFunction, approveWorkAxiosFunction, submitClientFeedbackAxiosFunction } from "../Services/ClientApi.js";

const workApprovalSchema = z.object({
  contractId: z.string().min(1, "Please select a contract"),
});

const feedbackSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
});

const WorkApprovalFeedback = () => {
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [loadingContracts, setLoadingContracts] = useState(true);

  // Approve section state
  const [approveMessage, setApproveMessage] = useState("");
  const [approveError, setApproveError] = useState("");
  const [isApproving, setIsApproving] = useState(false);

  // Feedback section state
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [isFeedbackSubmitting, setIsFeedbackSubmitting] = useState(false);

  const {
    register: registerApprove,
    handleSubmit: handleApproveSubmit,
    reset: resetApprove,
    watch: watchApprove,
    formState: { errors: approveErrors },
  } = useForm({
    resolver: zodResolver(workApprovalSchema),
  });

  const {
    register: registerFeedback,
    handleSubmit: handleFeedbackSubmit,
    reset: resetFeedback,
    formState: { errors: feedbackErrors },
  } = useForm({
    resolver: zodResolver(feedbackSchema),
  });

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

  // Load client's contracts for the dropdown
  const loadContracts = async () => {
    if (!client || !client._id) return;
    setLoadingContracts(true);
    try {
      const res = await getClientContractsAxiosFunction(client._id);
      setContracts(res.data.contracts || []);
    } catch (err) {
      setApproveError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoadingContracts(false);
    }
  };

  useEffect(() => {
    loadContracts();
  }, [client]);

  const selectedContract = contracts.find((c) => c._id === watchApprove("contractId"));
  // Fiverr jaisa rule: rating/feedback sirf complete (Approved)
  // contract ke baad di jati hai.
  const hasApprovedContract = contracts.some((c) => c.status === "Approved");

  // Sirf "Under Review" contract approve ho sakta hai — matlab Freelancer
  // ne kaam submit kiya ho. Approve karne par hi escrow payment release
  // hoti hai, is liye bina kaam dekhe approve nahi ho sakta.
  const approvableContracts = contracts.filter(
    (c) => c.status === "Under Review"
  );
  const noApprovableContracts = !loadingContracts && approvableContracts.length === 0;

  const handleApprovalSubmit = async (data) => {
    setApproveMessage("");
    setApproveError("");
    try {
      setIsApproving(true);
      const res = await approveWorkAxiosFunction({
        contractId: data.contractId,
      });
      setApproveMessage(res.data.message || "Work approved successfully!");
      resetApprove();
      // Approve ke baad list dobara load karein, taake Approved
      // contract dropdown se foran gayab ho jaye.
      loadContracts();
    } catch (err) {
      setApproveError(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsApproving(false);
    }
  };

  const handleFeedbackFormSubmit = async (data) => {
    setFeedbackMessage("");
    setFeedbackError("");
    try {
      setIsFeedbackSubmitting(true);
      const res = await submitClientFeedbackAxiosFunction({
        userRole: "Client",
        issueCategory: "Feedback",
        subject: data.subject,
        description: data.description,
      });
      setFeedbackMessage(res.data.message || "Feedback submitted successfully!");
      resetFeedback();
    } catch (err) {
      setFeedbackError(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsFeedbackSubmitting(false);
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
            <h3 className="fw-bold text-dark">Work Approval & Feedback</h3>
          </div>

          {/* SECTION 1: Work Approval */}
          <h5 className="fw-bold text-dark mb-3">Approve Work</h5>
          {noApprovableContracts ? (
            <div className="alert alert-warning text-center small" role="alert">
              No work has been submitted for review yet. When the freelancer submits work, the contract will become "Under Review" and you can approve it to release the payment.
            </div>
          ) : (
            <form onSubmit={handleApproveSubmit(handleApprovalSubmit)}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Select Contract</label>
                <select
                  className="form-select"
                  {...registerApprove("contractId")}
                  disabled={loadingContracts}
                >
                  <option value="">{loadingContracts ? "Loading contracts..." : "Select a contract"}</option>
                  {approvableContracts.map((contract) => (
                    <option key={contract._id} value={contract._id}>
                      {contract.contractTitle} — {contract.freelancerName || ""} ({contract.status || ""})
                    </option>
                  ))}
                </select>
                {approveErrors.contractId && (
                  <span className="text-danger small">{approveErrors.contractId.message}</span>
                )}
              </div>

              {selectedContract?.latestSubmission?.deliverableLink && (
                <div className="alert alert-info small" role="alert">
                  <div className="fw-bold">Submitted work:</div>
                  <a href={selectedContract.latestSubmission.deliverableLink} target="_blank" rel="noreferrer">View Delivery</a>
                  {selectedContract.latestSubmission.notes && (
                    <div className="text-muted mt-1">{selectedContract.latestSubmission.notes}</div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isApproving || noApprovableContracts}
                className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
              >
                {isApproving ? "Processing Approval..." : "Approve Work & Release Funds"}
              </button>
            </form>
          )}

          {approveMessage && (
            <div className="alert alert-success mt-3 py-2 text-center small" role="alert">
              {approveMessage}
            </div>
          )}
          {approveError && (
            <div className="alert alert-danger mt-3 py-2 text-center small" role="alert">
              {approveError}
            </div>
          )}

          <hr className="my-4" />

          {/* SECTION 2: Feedback — sirf Approved contract ke baad */}
          <h5 className="fw-bold text-dark mb-3">Send Feedback</h5>
          {!hasApprovedContract ? (
            <div className="alert alert-info text-center small" role="alert">
              Please give feedback after an order is complete — you have no approved contracts yet.
            </div>
          ) : (
          <form onSubmit={handleFeedbackSubmit(handleFeedbackFormSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Subject</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Great work on the website"
                {...registerFeedback("subject")}
              />
              {feedbackErrors.subject && (
                <span className="text-danger small">{feedbackErrors.subject.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Description</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Write your feedback..."
                {...registerFeedback("description")}
              ></textarea>
              {feedbackErrors.description && (
                <span className="text-danger small">{feedbackErrors.description.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isFeedbackSubmitting}
              className="btn btn-outline-dark w-100 py-2 fw-bold mt-2 rounded-3"
            >
              {isFeedbackSubmitting ? "Sending Feedback..." : "Submit Feedback"}
            </button>
          </form>
          )}

          {feedbackMessage && (
            <div className="alert alert-success mt-3 py-2 text-center small" role="alert">
              {feedbackMessage}
            </div>
          )}
          {feedbackError && (
            <div className="alert alert-danger mt-3 py-2 text-center small" role="alert">
              {feedbackError}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default WorkApprovalFeedback;
