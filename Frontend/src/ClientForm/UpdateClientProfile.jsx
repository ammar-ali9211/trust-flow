import React, { useState } from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod Validation Schema for Profile & Password Update
const updateClientSchema = z.object({
  clientId: z.string().min(1, "Client ID is required"),
  name: z.string().min(2, "Client name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const UpdateClientProfile = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(updateClientSchema),
  });

  const handleUpdateSubmit = async (data) => {
    setServerMessage("");
    setServerError("");

    try {
      // Destructure to separate ID from payload body
      const { clientId, ...updateData } = data;

      // Backend route: PUT /api/client/update/:clientId
      const response = await axios.put(`http://localhost:3000/api/client/update/${clientId}`, updateData);
      
      setServerMessage(response.data.message || "Client profile updated successfully");
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while updating profile");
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
            <h3 className="fw-bold text-dark">Update Name & Password</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleUpdateSubmit)}>
            
            {/* Client ID */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Client ID (MongoDB ID)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter client ID" 
                {...register("clientId")}
              />
              {errors.clientId && (
                <span className="text-danger small">{errors.clientId.message}</span>
              )}
            </div>

            {/* Client Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Client Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Ammar" 
                {...register("name")}
              />
              {errors.name && (
                <span className="text-danger small">{errors.name.message}</span>
              )}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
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