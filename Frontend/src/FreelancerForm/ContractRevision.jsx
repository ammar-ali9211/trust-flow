import React from 'react';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contractRevisionSchema = z.object({
  contractId: z.string().min(1, "Contract ID or Title is required"),
  reason: z.string().min(1, "Reason for revision is required"),
  budget: z.string().min(1, "Updated budget is required"),
  deadline: z.string().min(1, "Updated deadline is required"),
  details: z.string().min(5, "Revision details must be at least 5 characters"),
});

const ContractRevision = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(contractRevisionSchema),
  });

  const handleRevisionSubmit = (data) => {
    console.log("Contract Revision Data:", data);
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
            <h3 className="fw-bold text-dark">Contract Revision Request</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleRevisionSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Contract ID / Title</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. asdf"
                {...register("contractId")}
              />
              {errors.contractId && (
                <span className="text-danger small">{errors.contractId.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Reason for Revision</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Scope adjustment"
                {...register("reason")}
              />
              {errors.reason && (
                <span className="text-danger small">{errors.reason.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Updated Budget ($)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="21"
                {...register("budget")}
              />
              {errors.budget && (
                <span className="text-danger small">{errors.budget.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Updated Deadline (Days)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="13"
                {...register("deadline")}
              />
              {errors.deadline && (
                <span className="text-danger small">{errors.deadline.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Revision Details & Comments</label>
              <textarea 
                className="form-control"
                rows="4"
                placeholder="Explain the revision details..."
                {...register("details")}
              ></textarea>
              {errors.details && (
                <span className="text-danger small">{errors.details.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Submitting Revision..." : "Submit Revision Request"}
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

export default ContractRevision;