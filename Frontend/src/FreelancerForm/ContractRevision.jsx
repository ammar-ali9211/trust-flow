import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import api from "../../api.js";

const contractRevisionSchema = z.object({
  contractId: z.string().min(1, "Please select a contract"),
  contractTitle: z.string().min(1, "Contract title is required"),
  terms: z.string().min(5, "Terms must be at least 5 characters"),
  status: z.string().min(1, "Please select a status"),
});

const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const ContractRevision = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contracts, setContracts] = useState([]);
  const [loadingContracts, setLoadingContracts] = useState(true);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(contractRevisionSchema),
  });

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    const loadContracts = async () => {
      try {
        const res = await api.get(`/freelancer/contracts/${session._id}`);
        setContracts(res.data.contracts || []);
      } catch (err) {
        setServerError(err.response?.data?.message || "Server error while loading contracts");
      } finally {
        setLoadingContracts(false);
      }
    };

    loadContracts();
  }, [navigate]);

  const handleContractSelect = (e) => {
    const selected = contracts.find((c) => c._id === e.target.value);
    if (selected) {
      setValue("contractTitle", selected.contractTitle || "");
      setValue("terms", selected.terms || "");
      setValue("status", selected.status || "pending");
    }
  };

  const handleRevisionSubmit = async (data) => {
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await api.put(`/freelancer/contract/${data.contractId}`, {
        contractTitle: data.contractTitle,
        terms: data.terms,
        status: data.status,
      });
      setServerMessage(res.data.message || "Contract updated successfully!");
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while updating contract");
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
            <h3 className="fw-bold text-dark">Contract Revision</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleRevisionSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Select Contract</label>
              <select
                className="form-select"
                {...register("contractId")}
                onChange={(e) => {
                  setValue("contractId", e.target.value);
                  handleContractSelect(e);
                }}
                disabled={loadingContracts}
              >
                <option value="">
                  {loadingContracts ? "Loading contracts..." : contracts.length === 0 ? "No contracts found" : "Select a contract"}
                </option>
                {contracts.map((contract) => (
                  <option key={contract._id} value={contract._id}>
                    {contract.contractTitle} (${Number(contract.amount || 0).toLocaleString()})
                  </option>
                ))}
              </select>
              {errors.contractId && (
                <span className="text-danger small">{errors.contractId.message}</span>
              )}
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
                placeholder="Enter updated contract terms..."
                {...register("terms")}
              ></textarea>
              {errors.terms && (
                <span className="text-danger small">{errors.terms.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Status</label>
              <select className="form-select" {...register("status")}>
                <option value="">Select Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              {errors.status && (
                <span className="text-danger small">{errors.status.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Updating Contract..." : "Update Contract"}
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
