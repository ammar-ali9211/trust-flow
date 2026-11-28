import React, { useState } from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod Validation Schema for Profile Deletion
const deleteClientSchema = z.object({
  clientId: z.string().min(1, "Client ID is required"),
});

const DeleteClientProfile = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(deleteClientSchema),
  });

  const handleDeleteSubmit = async (data) => {
    setServerMessage("");
    setServerError("");

    try {
      // Backend route: DELETE /api/client/delete/:clientId
      const response = await axios.delete(`http://localhost:3000/api/client/delete/${data.clientId}`);
      
      setServerMessage(response.data.message || "Client profile deleted successfully");
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while deleting profile");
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
            <h3 className="fw-bold text-dark text-danger">Delete Client Profile</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleDeleteSubmit)}>
            
            {/* Client ID */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Client ID (MongoDB ID)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter client ID to delete" 
                {...register("clientId")}
              />
              {errors.clientId && (
                <span className="text-danger small">{errors.clientId.message}</span>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-danger w-100 py-2 fw-bold mt-2 rounded-3 shadow-sm border-0"
            >
              {isSubmitting ? "Deleting..." : "Delete Profile Permanently"}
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

export default DeleteClientProfile;