import React, { useState } from 'react';
import './SupportStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitClientFeedbackAxiosFunction } from "../Services/ClientApi.js";

const supportTicketSchema = z.object({
  userRole: z.string().min(1, "Please select a user role"),
  issueCategory: z.string().min(1, "Please select an issue category"),
  subject: z.string().min(1, "Subject / Title is required"),
  description: z.string().min(5, "Detailed description must be at least 5 characters"),
});

const SupportTicket = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(supportTicketSchema),
  });

  const handleTicketSubmit = async (data) => {
    setServerMessage("");
    setServerError("");

    try {
      // Backend route: POST /client/feedback
      const response = await submitClientFeedbackAxiosFunction(data);

      setServerMessage(response.data.message || "Support ticket submitted successfully!");
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while submitting support ticket");
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <div className="col-12 col-md-10 col-lg-6">
        <div className="card shadow border-0 p-4 rounded-3">

          {/* Header */}
          <div className="text-center mb-4">
            <span className="badge text-dark mb-2 px-3 py-2 rounded-pill fw-bold bg-brand-yellow">
              Help Center
            </span>
            <h3 className="fw-bold text-dark">Support And Help</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleTicketSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">User Role</label>
              <select className="form-select" {...register("userRole")}>
                <option value="">Select User Role</option>
                <option value="freelancer">Freelancer</option>
                <option value="client">Client</option>
              </select>
              {errors.userRole && (
                <span className="text-danger small">{errors.userRole.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Issue Category</label>
              <select className="form-select" {...register("issueCategory")}>
                <option value="">Select Issue Category</option>
                <option value="escrow">Escrow & Payment Issue</option>
                <option value="account">Account Access / Verification</option>
                <option value="technical">Technical Bug / Website Error</option>
                <option value="other">General Inquiry</option>
              </select>
              {errors.issueCategory && (
                <span className="text-danger small">{errors.issueCategory.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Subject / Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Unable to process escrow withdrawal"
                {...register("subject")}
              />
              {errors.subject && (
                <span className="text-danger small">{errors.subject.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Detailed Description</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Explain the error or issue in detail..."
                {...register("description")}
              ></textarea>
              {errors.description && (
                <span className="text-danger small">{errors.description.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Attach Screenshot (Optional)</label>
              <input type="file" className="form-control" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Submitting Ticket..." : "Submit Ticket"}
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

export default SupportTicket;
