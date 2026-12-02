import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getClientContractsAxiosFunction, requestRefundAxiosFunction } from "../Services/ClientApi.js";

const refundRequestSchema = z.object({
  contractId: z.string().min(1, "Please select a contract"),
  reason: z.string().min(5, "Please describe the reason for refund (at least 5 characters)"),
});

const RefundRequest = () => {
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [loadingContracts, setLoadingContracts] = useState(true);
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(refundRequestSchema),
  });

  // Session guard: no stored client -> login page
  useEffect(() => {
    let stored = null;
    try {
      stored = JSON.parse(sessionStorage.getItem("trustflow_client"));
    } catch {
      stored = null;
    }
    if (!stored || !stored._id) {
      navigate("/client/sign-in");
      return;
    }
    setClient(stored);
  }, [navigate]);

  // Load client's contracts for the dropdown
  useEffect(() => {
    if (!client || !client._id) return;
    const loadContracts = async () => {
      setLoadingContracts(true);
      try {
        const res = await getClientContractsAxiosFunction(client._id);
        // Dispute sirf us contract par jis par escrow paisa atka ho.
        setContracts((res.data.contracts || []).filter((c) => ["Accepted", "Funded", "Active", "Under Review", "Revision Requested"].includes(c.status)));
      } catch (err) {
        setServerError(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoadingContracts(false);
      }
    };
    loadContracts();
  }, [client]);

  const handleRefundSubmit = async (data) => {
    setServerMessage("");
    setServerError("");
    try {
      setIsSubmitting(true);
      const res = await requestRefundAxiosFunction({
        contractId: data.contractId,
        clientEmail: client.email,
        reason: data.reason,
      });
      setServerMessage(res.data.message || "Refund request submitted successfully!");
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const noContracts = !loadingContracts && contracts.length === 0;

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

          {noContracts ? (
            <div className="alert alert-warning text-center small" role="alert">
              No contracts are eligible for a refund yet — refunds are only available for Funded or Under Review contracts.
            </div>
          ) : (
            <form onSubmit={handleSubmit(handleRefundSubmit)}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Select Contract</label>
                <select className="form-select" {...register("contractId")} disabled={loadingContracts}>
                  <option value="">{loadingContracts ? "Loading contracts..." : "Select a contract"}</option>
                  {contracts.map((contract) => (
                    <option key={contract._id} value={contract._id}>
                      {contract.contractTitle} — {contract.freelancerName || ""} (${Number(contract.amount || 0).toFixed(2)})
                    </option>
                  ))}
                </select>
                {errors.contractId && (
                  <span className="text-danger small">{errors.contractId.message}</span>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Reason for Refund</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Please describe why you are requesting a refund from escrow..."
                  {...register("reason")}
                ></textarea>
                {errors.reason && (
                  <span className="text-danger small">{errors.reason.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || noContracts}
                className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
              >
                {isSubmitting ? "Submitting Request..." : "Request Escrow Refund"}
              </button>
            </form>
          )}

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
