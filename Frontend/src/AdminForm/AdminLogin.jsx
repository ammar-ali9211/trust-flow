import React from 'react';
import './AdminStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Zod Validation Schema
const adminLoginSchema = z.object({
  email: z.string().email("Invalid admin email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  securityKey: z.string().min(1, "Security Access Key is required"),
});

const AdminLogin = () => {
  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: "ytammar302@gmail.com",
      password: "ammar123",
      securityKey: "0000" // Yahan apni fixed security key likh dein
    }
  });

  const handleAdminLogin = (data) => {
    console.log("Admin Login Data:", data);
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
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleAdminLogin)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Admin Email</label>
              <input 
                type="email" 
                className="form-control" 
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
                {...register("password")}
              />
              {errors.password && (
                <span className="text-danger small">{errors.password.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Security Access Key</label>
              <input 
                type="password" 
                className="form-control" 
                {...register("securityKey")}
              />
              {errors.securityKey && (
                <span className="text-danger small">{errors.securityKey.message}</span>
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