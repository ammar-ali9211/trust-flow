import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getFreelancerContractsAxiosFunction, submitWorkAxiosFunction } from "../Services/FreelancerApi.js";

const workSubmissionSchema = z.object({
  contractId: z.string().min(1, "Please select a contract"),
  projectTitle: z.string().min(1, "Contract / Project title is required"),
  deliverableLink: z.string().url("Please enter a valid URL (GitHub, Figma, or Drive)"),
  notes: z.string().min(5, "Submission notes must be at least 5 characters"),
});

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const WorkSubmission = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contracts, setContracts] = useState([]);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(workSubmissionSchema),
  });

  const loadContracts = () => {
    const session = getSession();
    if (!session || !session._id) return;
    // Sirf wohi contracts jin par kaam chal raha hai — Accepted, Funded
    // ya Revision Requested. Submit karne par contract "Under Review"
    // ho jayega aur Client ko review ka option milega.
    getFreelancerContractsAxiosFunction(session._id)
      .then((res) => setContracts((res.data.contracts || []).filter((c) => ["Accepted", "Funded", "Active", "Revision Requested"].includes(c.status))))
      .catch((err) => setServerError(err.response?.data?.message || "Something went wrong"));
  };

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }
    loadContracts();
  }, [navigate]);

  const handleWorkSubmit = async (data) => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await submitWorkAxiosFunction({
        freelancerId: session._id,
        contractId: data.contractId,
        projectTitle: data.projectTitle,
        deliverableLink: data.deliverableLink,
        notes: data.notes,
      });
      setServerMessage(res.data.message || "Work submitted successfully!");
      reset();
      // Submit ke baad list dobara load karein, taake Under Review
      // hua contract dropdown se foran gayab ho jaye.
      loadContracts();
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while submitting work");
    } finally {
      setIsSubmitting(false);
    }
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

          {/* Form */}
          <form onSubmit={handleSubmit(handleWorkSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Select Contract</label>
              <select className="form-select" {...register("contractId")}>
                <option value="">Select a contract</option>
                {contracts.map((contract) => (
                  <option key={contract._id} value={contract._id}>
                    {contract.contractTitle} ({contract.status || ""})
                  </option>
                ))}
              </select>
              {errors.contractId && (
                <span className="text-danger small">{errors.contractId.message}</span>
              )}
            </div>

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
