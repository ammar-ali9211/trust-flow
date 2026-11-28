import React from 'react';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contractSchema = z.object({
  title: z.string().min(1, "Contract title is required"),
  clientEmail: z.string().email("Invalid client email address"),
  budget: z.coerce.number().min(1, "Budget must be greater than 0"),
  deadline: z.coerce.number().min(1, "Deadline must be at least 1 day"),
  description: z.string().min(5, "Description must be at least 5 characters"),
});

const ContractBuilder = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(contractSchema),
  });

  const handleContractSubmit = (data) => {
    console.log("Contract Proposal Data:", data);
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
            <h3 className="fw-bold text-dark">Contract Builder</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleContractSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Contract Title</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Website Redesign Project" 
                {...register("title")}
              />
              {errors.title && (
                <span className="text-danger small">{errors.title.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Client Email</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="client@example.com" 
                {...register("clientEmail")}
              />
              {errors.clientEmail && (
                <span className="text-danger small">{errors.clientEmail.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Project Budget ($)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="500" 
                {...register("budget")}
              />
              {errors.budget && (
                <span className="text-danger small">{errors.budget.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Deadline (Days)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="10" 
                {...register("deadline")}
              />
              {errors.deadline && (
                <span className="text-danger small">{errors.deadline.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Project Description</label>
              <textarea 
                className="form-control" 
                rows="3" 
                placeholder="Enter project details and scope..."
                {...register("description")}
              ></textarea>
              {errors.description && (
                <span className="text-danger small">{errors.description.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Sending Proposal..." : "Send Contract Proposal"}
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

export default ContractBuilder;