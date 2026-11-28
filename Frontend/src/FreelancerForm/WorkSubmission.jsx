import React from 'react';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const workSubmissionSchema = z.object({
  projectTitle: z.string().min(1, "Contract / Project title is required"),
  deliverableLink: z.string().url("Please enter a valid URL (GitHub, Figma, or Drive)"),
  notes: z.string().min(5, "Submission notes must be at least 5 characters"),
});

const WorkSubmission = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(workSubmissionSchema),
  });

  const handleWorkSubmit = (data) => {
    console.log("Work Submission Data:", data);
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
            <h3 className="fw-bold text-dark">Submit Work</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleWorkSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Contract / Project Title</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. E-commerce Website Development" 
                {...register("projectTitle")}
              />
              {errors.projectTitle && (
                <span className="text-danger small">{errors.projectTitle.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Project Deliverable Link (GitHub / Figma / Drive)</label>
              <input 
                type="url" 
                className="form-control" 
                placeholder="https://github.com/username/project" 
                {...register("deliverableLink")}
              />
              {errors.deliverableLink && (
                <span className="text-danger small">{errors.deliverableLink.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Upload File / Proof (Optional)</label>
              <input type="file" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Submission Notes for Client</label>
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="Describe the completed work, features added, or instructions for review..."
                {...register("notes")}
              ></textarea>
              {errors.notes && (
                <span className="text-danger small">{errors.notes.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Submitting Work..." : "Submit Work for Review"}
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

export default WorkSubmission;