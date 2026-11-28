import React from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const workApprovalSchema = z.object({
  contractId: z.string().min(1, "Contract ID is required"),
  releaseAction: z.string().min(1, "Please select a release action"),
  rating: z.string().min(1, "Please select a rating"),
  feedback: z.string().min(5, "Feedback must be at least 5 characters"),
});

const WorkApprovalFeedback = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(workApprovalSchema),
  });

  const handleApprovalSubmit = (data) => {
    console.log("Work Approval & Feedback Data:", data);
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
            <h3 className="fw-bold text-dark">Work Approval & Rating</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleApprovalSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Contract ID</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. CTR-1029" 
                {...register("contractId")}
              />
              {errors.contractId && (
                <span className="text-danger small">{errors.contractId.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Escrow Release Action</label>
              <select className="form-select" {...register("releaseAction")}>
                <option value="">Select Action</option>
                <option value="approve">Approve Work & Release Escrow Payment</option>
              </select>
              {errors.releaseAction && (
                <span className="text-danger small">{errors.releaseAction.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Rating for Freelancer</label>
              <select className="form-select" {...register("rating")}>
                <option value="">Select Rating</option>
                <option value="5">⭐⭐⭐⭐⭐ (5/5 - Excellent)</option>
                <option value="4">⭐⭐⭐⭐ (4/5 - Good)</option>
                <option value="3">⭐⭐⭐ (3/5 - Average)</option>
                <option value="2">⭐⭐ (2/5 - Poor)</option>
                <option value="1">⭐ (1/5 - Very Bad)</option>
              </select>
              {errors.rating && (
                <span className="text-danger small">{errors.rating.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Public Feedback / Review</label>
              <textarea 
                className="form-control" 
                rows="3" 
                placeholder="Write a review about the freelancer's performance..."
                {...register("feedback")}
              ></textarea>
              {errors.feedback && (
                <span className="text-danger small">{errors.feedback.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Processing Approval..." : "Approve Work & Release Funds"}
            </button>
          </form>

          {/* Server Response Feedbacks */}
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

export default WorkApprovalFeedback;