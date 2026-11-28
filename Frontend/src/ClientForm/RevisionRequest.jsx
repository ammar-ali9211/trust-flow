import React from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const revisionRequestSchema = z.object({
  contractTitle: z.string().min(1, "Contract Title / ID is required"),
  revisionFocus: z.string().min(1, "Revision Focus / Category is required"),
  requiredChanges: z.string().min(5, "Required changes & notes must be at least 5 characters"),
});

const RevisionRequest = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(revisionRequestSchema),
  });

  const handleRevisionSubmit = (data) => {
    console.log("Revision Request Data:", data);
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
            <h3 className="fw-bold text-dark">Request Work Revision</h3>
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
              <label className="form-label fw-semibold">Contract Title / ID</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. CTR-1029 - Web Design" 
                {...register("contractTitle")}
              />
              {errors.contractTitle && (
                <span className="text-danger small">{errors.contractTitle.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Revision Focus / Category</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. UI Colors, Responsive Design, Bug Fix" 
                {...register("revisionFocus")}
              />
              {errors.revisionFocus && (
                <span className="text-danger small">{errors.revisionFocus.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Required Changes & Notes</label>
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="List the specific modifications or corrections needed from the freelancer..."
                {...register("requiredChanges")}
              ></textarea>
              {errors.requiredChanges && (
                <span className="text-danger small">{errors.requiredChanges.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Attach Reference Image / File (Optional)</label>
              <input type="file" className="form-control" />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Sending Request..." : "Send Revision Request"}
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

export default RevisionRequest;