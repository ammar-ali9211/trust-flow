import React, { useState, useEffect } from 'react';
import './AdminStyle.css';
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAllDisputesAxiosFunction, updateDisputeAxiosFunction } from "../Services/AdminApi.js";

// Zod Validation Schema
// Note: backend ke paas evidence ke liye alag field nahi hai, is liye
// evidence audit notes ko dispute ki resolutionNotes mein save kiya jata hai
// (PUT /admin/dispute/update/:disputeId). Status wahi rehta hai jo dispute
// ka maujooda status hai — ye file status change nahi karti.
const evidenceUpdateSchema = z.object({
  submittedBy: z.string().min(1, "Please select who submitted the evidence"),
  auditNotes: z.string().min(5, "Evidence audit notes must be at least 5 characters"),
});

const DisputeEvidenceUpdate = () => {
  const navigate = useNavigate();
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Disputes list (GET /admin/disputes) — sirf backend se, koi dummy data nahi
  const [disputes, setDisputes] = useState([]);
  const [disputesLoading, setDisputesLoading] = useState(false);
  const [selectedDisputeId, setSelectedDisputeId] = useState("");

  const selectedDispute = disputes.find((d) => d._id === selectedDisputeId) || null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(evidenceUpdateSchema),
    defaultValues: {
      submittedBy: "",
      auditNotes: "",
    }
  });

  // Admin session guard — login na ho (session ya token na ho)
  // to /admin (login) par bhej do. AdminDashboard jaisa hi check.
  useEffect(() => {
    if (!sessionStorage.getItem("trustflow_admin") || !sessionStorage.getItem("adminToken")) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("trustflow_admin");
    sessionStorage.removeItem("adminToken");
    navigate("/admin");
  };

  const fetchDisputes = async () => {
    setDisputesLoading(true);
    setServerError("");
    try {
      const res = await getAllDisputesAxiosFunction();
      setDisputes(res.data.disputes || []);
    } catch (err) {
      setServerError(err.response?.data?.message || "Error fetching disputes");
    } finally {
      setDisputesLoading(false);
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, []);

  const handleDisputeSelect = (disputeId) => {
    setSelectedDisputeId(disputeId);
    setServerMessage("");
    setServerError("");
  };

  const handleEvidenceSubmit = async (data) => {
    if (!selectedDisputeId) {
      setServerError("Please select a dispute first");
      return;
    }
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      // Evidence notes ko resolutionNotes mein save karo; status maujooda
      // status hi rehta hai (evidence update status change nahi karta).
      // Kaun evidence submit kar raha hai, ye notes ke saath record ho jata hai.
      const res = await updateDisputeAxiosFunction(selectedDisputeId, {
        status: selectedDispute?.status || "Pending",
        resolutionNotes: `Evidence submitted by ${data.submittedBy}: ${data.auditNotes}`,
      });
      setServerMessage(res.data.message || "Evidence notes saved successfully");
      reset({ submittedBy: "", auditNotes: "" });
      setSelectedDisputeId("");
      fetchDisputes(); // List refresh karo
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while saving evidence notes");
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
              Admin Portal
            </span>
            <h3 className="fw-bold text-dark">Updated Dispute Evidence</h3>
            <button
              onClick={handleLogout}
              className="btn btn-outline-dark btn-sm fw-bold px-3 py-1 rounded-3 mt-2"
            >
              Logout
            </button>
          </div>

          {/* Dispute chuno — GET /admin/disputes se */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Select Dispute</label>
            <select
              className="form-select"
              value={selectedDisputeId}
              onChange={(e) => handleDisputeSelect(e.target.value)}
              disabled={disputesLoading}
            >
              <option value="">Select a dispute</option>
              {disputes.map((d) => (
                <option key={d._id} value={d._id}>
                  Dispute {(d._id ? "#" + String(d._id).slice(-6).toUpperCase() : "—")} — Contract {(d.contractId ? "#" + String(d.contractId).slice(-6).toUpperCase() : "—")} ({d.status || "no status"})
                </option>
              ))}
            </select>
            {disputesLoading && (
              <span className="text-muted small">Loading disputes...</span>
            )}
            {!disputesLoading && disputes.length === 0 && (
              <span className="text-muted small">No disputes found.</span>
            )}
          </div>

          {/* Chune hue dispute ki asal details (backend se) */}
          {selectedDispute && (
            <div className="bg-light rounded-3 p-3 mb-3 border">
              <p className="small mb-1"><strong>Dispute:</strong> <span title={selectedDispute._id}>{(selectedDispute._id ? "#" + String(selectedDispute._id).slice(-6).toUpperCase() : "—")}</span></p>
              <p className="small mb-1"><strong>Contract:</strong> <span title={selectedDispute.contractId || ""}>{(selectedDispute.contractId ? "#" + String(selectedDispute.contractId).slice(-6).toUpperCase() : "—")}</span></p>
              <p className="small mb-1"><strong>Current Status:</strong> {selectedDispute.status || "-"}</p>
              <p className="small mb-0"><strong>Existing Notes:</strong> {selectedDispute.resolutionNotes || "-"}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleEvidenceSubmit)}>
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
              disabled={isSubmitting || !selectedDisputeId}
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
