import React, { useState } from 'react';
import './AdminStyle.css';
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { adminLoginAxiosFunction } from "../Services/AdminApi.js";

// Zod Validation Schema
const adminLoginSchema = z.object({
  email: z.string().email("Invalid admin email address"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128, "Password cannot exceed 128 characters"),
});

const AdminLogin = () => {
  const navigate = useNavigate();
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    }
  });

  const handleAdminLogin = async (data) => {
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await adminLoginAxiosFunction({
        email: data.email,
        password: data.password,
      });
      setServerMessage(res.data.message || "Login successful");
      // Admin session save karo (sirf admin object, password kabhi save mat karo)
      sessionStorage.setItem("trustflow_admin", JSON.stringify(res.data.admin));
      if (res.data.token) {
        sessionStorage.setItem("adminToken", res.data.token);
      }
      navigate("/admin/dashboard");
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while logging in");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <div className="col-12 col-md-8 col-lg-5">
        <div className="card shadow border-0 p-4 rounded-3">

          {/* Header */}
          <div className="text-center mb-4">
            <span className="badge text-dark mb-2 px-3 py-2 rounded-pill fw-bold bg-brand-yellow">
              Admin Portal
            </span>
            <h3 className="fw-bold text-dark">TrustFlow Admin</h3>
            <p className="text-secondary small mb-0">Admin login only — no registration.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleAdminLogin)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Admin Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter admin email"
                {...register("email")}
              />
              {errors.email && (
                <span className="text-danger small">{errors.email.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                {...register("password")}
              />
              {errors.password && (
                <span className="text-danger small">{errors.password.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-3 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Logging in..." : "Login to Admin Panel"}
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

export default AdminLogin;
