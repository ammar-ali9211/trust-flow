import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { updateClientProfileAxiosFunction } from "../Services/ClientApi.js";

// Zod Validation Schema for Profile Update (password optional)
// Naya password tabhi badle jab current password bhi diya ho (Bistro jaisa)
const updateClientSchema = z.object({
  name: z.string().min(2, "Client name must be at least 2 characters"),
  industry: z.string().min(1, "Industry / Field is required"),
  currentPassword: z.string().optional(),
  password: z.string().optional(),
}).refine(
  (data) => !data.password || (data.password.length >= 8 && data.password.length <= 50),
  { message: "New password must be 8 to 50 characters", path: ["password"] }
).refine(
  (data) => !data.password || (data.currentPassword && data.currentPassword.length > 0),
  { message: "Current password is required to change your password", path: ["currentPassword"] }
);

const UpdateClientProfile = () => {
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(updateClientSchema),
  });

  // Session guard: no stored client -> login page; prefill from session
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
    reset({ name: stored.name || "", industry: stored.industry || "", currentPassword: "", password: "" });
  }, [navigate, reset]);

  const handleUpdateSubmit = async (data) => {
    setServerMessage("");
    setServerError("");
    try {
      setIsSubmitting(true);
      const payload = { name: data.name, industry: data.industry };
      if (data.password) {
        payload.password = data.password;
        payload.currentPassword = data.currentPassword;
      }
      const response = await updateClientProfileAxiosFunction(client._id, payload);
      setServerMessage(response.data.message || "Client profile updated successfully");
      // Keep the stored session in sync with the updated profile
      const updatedClient = response.data.client || { ...client, name: data.name, industry: data.industry };
      sessionStorage.setItem("trustflow_client", JSON.stringify(updatedClient));
      setClient(updatedClient);
      reset({ name: updatedClient.name || "", industry: updatedClient.industry || "", currentPassword: "", password: "" });
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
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
              Client Portal
            </span>
            <h3 className="fw-bold text-dark">Update Profile</h3>
            {client && <p className="text-muted small mb-0">Logged in as {client.email}</p>}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleUpdateSubmit)}>

            {/* Client Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Client Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Acme Corp"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-danger small">{errors.name.message}</span>
              )}
            </div>

            {/* Industry */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Industry / Field</label>
              <input
                type="text"
                className="form-control"
                placeholder="E-commerce, Tech, Marketing"
                {...register("industry")}
              />
              {errors.industry && (
                <span className="text-danger small">{errors.industry.message}</span>
              )}
            </div>

            {/* Current Password (naya password badalne ke liye zaroori) */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Current Password (required only to change password)</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your current password"
                {...register("currentPassword")}
              />
              {errors.currentPassword && (
                <span className="text-danger small">{errors.currentPassword.message}</span>
              )}
            </div>

            {/* Password (optional) */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Password (optional — leave blank to keep your current password)</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter new password"
                {...register("password")}
              />
              {errors.password && (
                <span className="text-danger small">{errors.password.message}</span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Updating..." : "Update Profile"}
            </button>
          </form>

          {/* Feedbacks */}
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

export default UpdateClientProfile;
