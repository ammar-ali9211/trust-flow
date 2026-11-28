import React, { useState } from 'react';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod Validation Schema for Freelancer Name, Password & Skills Update
const updateFreelancerSchema = z.object({
  freelancerId: z.string().min(1, "Freelancer ID is required"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  skills: z.string().min(2, "Skills are required (comma separated)"),
});

const UpdateFreelancerProfile = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(updateFreelancerSchema),
  });

  const handleUpdateSubmit = async (data) => {
    setServerMessage("");
    setServerError("");

    try {
      const { freelancerId, skills, ...rest } = data;
      
      // Skills ko comma-separated string se array mein convert kar rahe hain taake database mein save ho sake
      const formattedData = {
        ...rest,
        skills: skills.split(",").map(s => s.trim())
      };

      // Backend route: PUT /api/freelancer/update/:freelancerId
      const response = await axios.put(`http://localhost:3000/api/freelancer/update/${freelancerId}`, formattedData);
      
      setServerMessage(response.data.message || "Freelancer profile updated successfully");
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
              Freelancer Portal
            </span>
            <h3 className="fw-bold text-dark">Update Name, Password & Skills</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleUpdateSubmit)}>
            
            {/* Freelancer ID */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Freelancer ID (MongoDB ID)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter freelancer ID" 
                {...register("freelancerId")}
              />
              {errors.freelancerId && (
                <span className="text-danger small">{errors.freelancerId.message}</span>
              )}
            </div>

            {/* Freelancer Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Freelancer Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Ali Khan" 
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

            {/* Skills */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Skills (Comma separated)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. React, Node.js, MongoDB" 
                {...register("skills")}
              />
              {errors.skills && (
                <span className="text-danger small">{errors.skills.message}</span>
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

export default UpdateFreelancerProfile;