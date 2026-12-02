import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FreelancerStyle.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { freelancerRegisterAxiosFunction } from "../Services/FreelancerApi.js";

const freelancerSchema = z.object({
  name: z.string().trim().min(1, "Name is Required"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(15, "Password cannot exceed 15 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one digit")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});

function FreelancerLoginRegister() {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(freelancerSchema),
  });

  const myFormSubmissionFunction = async (data) => {
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await freelancerRegisterAxiosFunction({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      setServerMessage(res.data.message || "Freelancer registered successfully!");
      if (res.data.freelancer) {
        sessionStorage.setItem("trustflow_freelancer", JSON.stringify(res.data.freelancer));
      }
      if (res.data.token) {
        sessionStorage.setItem("freelancerToken", res.data.token);
      }
      navigate("/freelancers/dashboard");
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while registering freelancer");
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
              Freelancer Portal
            </span>
            <h3 className="fw-bold text-dark">TrustFlow</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(myFormSubmissionFunction)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-danger small">{errors.name.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="freelancer@example.com"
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
                placeholder="••••••"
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
                className="btn btn-trustflow py-2 fw-bold rounded-3 bg-brand-yellow text-dark border-0"
              >
                {isSubmitting ? "Registering..." : "Register as Freelancer"}
              </button>

              <Link
                to="/freelancers/sign-in"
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
}

export default FreelancerLoginRegister;
