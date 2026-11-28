import React, { useState } from 'react';
import './AdminStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod Validation Schema
const deleteUserSchema = z.object({
  role: z.string().min(1, "Please select a user role"),
  userId: z.string().min(1, "User ID is required"),
});

const AdminDeleteUser = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(deleteUserSchema),
  });

  const handleDeleteSubmit = async (data) => {
    setServerMessage("");
    setServerError("");

    try {
      // Backend API call corresponding to deleteController
      const response = await axios.delete(`http://localhost:3000/api/admin/delete-user/${data.role}/${data.userId}`);
      
      setServerMessage(response.data.message || "User deleted successfully");
      reset(); // Form fields clear karne ke liye
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while deleting user");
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
            <h3 className="fw-bold text-dark">Delete User Management</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleDeleteSubmit)}>
            
            {/* Role Selection */}
            <div className="mb-3">
              <label className="form-label fw-semibold">User Role</label>
              <select className="form-select" {...register("role")}>
                <option value="">Select User Role</option>
                <option value="client">Client</option>
                <option value="freelancer">Freelancer</option>
              </select>
              {errors.role && (
                <span className="text-danger small">{errors.role.message}</span>
              )}
            </div>

            {/* User ID Input */}
            <div className="mb-3">
              <label className="form-label fw-semibold">User ID (MongoDB ID)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. 64f1b2c3e4b0... " 
                {...register("userId")}
              />
              {errors.userId && (
                <span className="text-danger small">{errors.userId.message}</span>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Deleting..." : "Delete User Record"}
            </button>
          </form>

          {/* Success / Error Feedbacks */}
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

export default AdminDeleteUser;