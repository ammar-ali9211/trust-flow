import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ClientStyle.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { clientRegisterAxiosFunction } from "../Services/ClientApi.js";

const clientRegisterSchema = z.object({
  name: z.string().trim().min(1, "Company / Client Name is required"),
  industry: z.string().min(1, "Industry / Field is required"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(15, "Password cannot exceed 15 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one digit")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});

const ClientLoginRegister = () => {
  const navigate = useNavigate();
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clientRegisterSchema),
  });

  const handleClientRegister = async (data) => {
    setServerMessage("");
    setServerError("");
    try {
      setIsSubmitting(true);
      const res = await clientRegisterAxiosFunction({
        name: data.name,
        industry: data.industry,
        email: data.email,
        password: data.password,
      });
      setServerMessage(res.data.message || "Client registered successfully!");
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
            <h3 className="fw-bold text-dark">TrustFlow</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleClientRegister)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Company / Client Name
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Acme Corp / John Doe"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-danger small">{errors.name.message}</span>
              )}
            </div>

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

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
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

            <div className="d-grid gap-2 mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-trustflow py-2 fw-bold rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
              >
                {isSubmitting ? "Registering..." : "Register as Client"}
              </button>
              <Link
                to="/client/sign-in"
                className="btn btn-outline-dark py-2 fw-bold rounded-3 text-decoration-none text-center"
              >
                Already have an account?{" "}
                <span className="text-decoration-underline ms-1">Login</span>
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

export default ClientLoginRegister;
