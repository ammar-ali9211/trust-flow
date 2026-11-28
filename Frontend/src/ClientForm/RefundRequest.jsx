import React from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const refundRequestSchema = z.object({
  contractId: z.string().min(1, "Contract ID is required"),
  refundAmount: z.coerce.number().min(1, "Refund amount must be greater than 0"),
  reason: z.string().min(1, "Please select a reason for refund"),
  explanation: z.string().min(5, "Detailed explanation must be at least 5 characters"),
});

const RefundRequest = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(refundRequestSchema),
  });

  const handleRefundSubmit = (data) => {
    console.log("Refund Request Data:", data);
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
            <h3 className="fw-bold text-dark">Escrow Refund Request</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleRefundSubmit)}>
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
              <label className="form-label fw-semibold">Refund Amount ($)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="500" 
                {...register("refundAmount")}
              />
              {errors.refundAmount && (
                <span className="text-danger small">{errors.refundAmount.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Reason for Refund</label>
              <select className="form-select" {...register("reason")}>
                <option value="">Select Reason for Refund</option>
                <option value="cancelled">Project Cancelled by Mutual Agreement</option>
                <option value="incomplete">Freelancer Failed to Deliver</option>
                <option value="quality">Unsatisfactory Quality / Breach of Contract</option>
              </select>
              {errors.reason && (
                <span className="text-danger small">{errors.reason.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Detailed Refund Explanation</label>
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="Please describe why you are requesting a refund from escrow..."
                {...register("explanation")}
              ></textarea>
              {errors.explanation && (
                <span className="text-danger small">{errors.explanation.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Submitting Request..." : "Request Escrow Refund"}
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

export default RefundRequest;