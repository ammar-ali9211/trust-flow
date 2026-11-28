import React from 'react';
import './AdminStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Zod Validation Schema
const disputeSchema = z.object({
  disputeCaseId: z.string().min(1, "Dispute Case ID is required"),
  resolutionStatus: z.string().min(1, "Please select a resolution status"),
  adminSummary: z.string().min(5, "Internal summary must be at least 5 characters"),
});

const AdminDisputeResolution = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(disputeSchema),
  });

  const handleDisputeSubmit = (data) => {
    console.log("Dispute Resolution Data:", data);
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <div className="col-12 col-md-10 col-lg-6">
        <div className="card shadow border-0 p-4 rounded-3">
          
          {/* Header */}
          <div className="text-center mb-4">
            <span className="badge text-dark mb-2 px-3 py-2 rounded-pill fw-bold bg-brand-yellow">
              Admin Portal
            </span>
            <h3 className="fw-bold text-dark">Dispute Resolution Overview</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleDisputeSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Dispute Case ID</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. DSP-8842" 
                {...register("disputeCaseId")}
              />
              {errors.disputeCaseId && (
                <span className="text-danger small">{errors.disputeCaseId.message}</span>
              )}
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Client Name</label>
                <input type="text" className="form-control bg-light" value="John Doe" readOnly />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Freelancer Name</label>
                <input type="text" className="form-control bg-light" value="Ali Khan" readOnly />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Disputed Escrow Amount ($)</label>
              <input type="text" className="form-control bg-light" value="$850.00" readOnly />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Resolution Status</label>
              <select className="form-select" {...register("resolutionStatus")}>
                <option value="">Select Resolution Status</option>
                <option value="under_review">Under Review</option>
                <option value="awaiting_evidence">Awaiting Additional Evidence</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
              {errors.resolutionStatus && (
                <span className="text-danger small">{errors.resolutionStatus.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Admin Internal Summary</label>
              <textarea 
                className="form-control" 
                rows="3" 
                placeholder="Summary of communication between client and freelancer..."
                {...register("adminSummary")}
              ></textarea>
              {errors.adminSummary && (
                <span className="json-error text-danger small">{errors.adminSummary.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Updating..." : "Update Case Status"}
            </button>
          </form>

          {/* Server Response Messages */}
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

export default AdminDisputeResolution;