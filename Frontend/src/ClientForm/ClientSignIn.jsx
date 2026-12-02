import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../ClientForm/ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { clientLoginAxiosFunction } from "../Services/ClientApi.js";

const clientSignInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const ClientSignIn = () => {
  const navigate = useNavigate();
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clientSignInSchema),
  });

  const handleClientSignIn = async (data) => {
    setServerMessage("");
    setServerError("");
    try {
      setIsSubmitting(true);
      const res = await clientLoginAxiosFunction({
        email: data.email,
        password: data.password,
      });
      setServerMessage(res.data.message || "Login successful!");
      if (res.data.client) {
        sessionStorage.setItem("trustflow_client", JSON.stringify(res.data.client));
      }
      if (res.data.token) {
        sessionStorage.setItem("clientToken", res.data.token);
      }
      navigate("/client/dashboard");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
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
              Client Portal
            </span>
            <h3 className="fw-bold text-dark">Sign In</h3>
            <p className="text-muted small">Access escrow deposits & milestone approvals</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleClientSignIn)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="client@company.com"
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
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password && (
                <span className="text-danger small">{errors.password.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Signing in..." : "Sign In as Client"}
            </button>

            <div className="text-center mt-4">
              <span className="small text-muted">Need a client account? </span>
              <Link to="/client" className="small fw-bold text-dark text-decoration-none ms-1">
                Create Account
              </Link>
            </div>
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

export default ClientSignIn;
