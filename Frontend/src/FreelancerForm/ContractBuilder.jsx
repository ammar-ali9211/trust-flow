import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import api from "../../api.js";

const contractSchema = z.object({
  clientId: z.string().min(1, "Client ID / Email is required"),
  contractTitle: z.string().min(1, "Contract title is required"),
  terms: z.string().min(5, "Terms must be at least 5 characters"),
  amount: z.coerce.number().min(1, "Amount must be greater than 0"),
});

const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const ContractBuilder = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(contractSchema),
  });

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
    }
  }, [navigate]);

  const handleContractSubmit = async (data) => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await api.post("/freelancer/contract", {
        freelancerId: session._id,
        clientId: data.clientId,
        contractTitle: data.contractTitle,
        terms: data.terms,
        amount: Number(data.amount),
      });
      setServerMessage(res.data.message || "Contract created successfully!");
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while creating contract");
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
            <h3 className="fw-bold text-dark">Contract Builder</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleContractSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Client ID / Email</label>
              <input
                type="text"
                className="form-control"
                placeholder="Client ki ID ya email likhein"
                {...register("clientId")}
              />
              {errors.clientId && (
                <span className="text-danger small">{errors.clientId.message}</span>
              )}
              <small className="text-muted">Client ki email likho to bhi chalega — system khud us ki ID dhoond lega. Ya Client apni dashboard se apni ID dekh sakta hai.</small>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Contract Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Website Redesign Project"
                {...register("contractTitle")}
              />
              {errors.contractTitle && (
                <span className="text-danger small">{errors.contractTitle.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Terms</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter contract terms and scope..."
                {...register("terms")}
              ></textarea>
              {errors.terms && (
                <span className="text-danger small">{errors.terms.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Amount ($)</label>
              <input
                type="number"
                className="form-control"
                placeholder="500"
                {...register("amount")}
              />
              {errors.amount && (
                <span className="text-danger small">{errors.amount.message}</span>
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
