import React from 'react';
import './AdminStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const evidenceUpdateSchema = z.object({
  disputeReferenceId: z.string().min(1, "Dispute Reference ID is required"),
  submittedBy: z.string().min(1, "Please select who submitted the evidence"),
  auditNotes: z.string().min(5, "Evidence audit notes must be at least 5 characters"),
});

const DisputeEvidenceUpdate = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(evidenceUpdateSchema),
  });

  const handleEvidenceSubmit = (data) => {
    console.log("Evidence Update Data:", data);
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
            <h3 className="fw-bold text-dark">Updated Dispute Evidence</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleEvidenceSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Dispute Reference ID</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. DSP-8842" 
                {...register("disputeReferenceId")}
              />
              {errors.disputeReferenceId && (
                <span className="text-danger small">{errors.disputeReferenceId.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Evidence Submitted By</label>
              <select className="form-select" {...register("submittedBy")}>
                <option value="">Select Submitter</option>
                <option value="client">Client</option>
                <option value="freelancer">Freelancer</option>
                <option value="third_party">Third Party Auditor</option>
              </select>
              {errors.submittedBy && (
                <span className="text-danger small">{errors.submittedBy.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Upload Additional File / Log</label>
              <input type="file" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Evidence Audit Notes</label>
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="Enter findings, chat logs, or technical review notes regarding the submitted evidence..."
                {...register("auditNotes")}
              ></textarea>
              {errors.auditNotes && (
                <span className="text-danger small">{errors.auditNotes.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Logging..." : "Log Evidence Record"}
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

export default DisputeEvidenceUpdate;