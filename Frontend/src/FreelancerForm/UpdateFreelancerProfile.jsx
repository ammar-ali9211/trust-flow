import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getFreelancerProfileAxiosFunction, updateFreelancerProfileAxiosFunction } from "../Services/FreelancerApi.js";

// Zod Validation Schema for Freelancer Name, Password & Skills Update
// Password optional hai: khaali chhoro to password change nahi hoga.
// Naya password tabhi badle jab current password bhi diya ho (Bistro jaisa).
const updateFreelancerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  currentPassword: z.string().optional(),
  password: z.string().optional().refine(
    (val) => !val || (val.length >= 8 && val.length <= 50),
    { message: "New password must be 8 to 50 characters" }
  ),
  skills: z.string().min(2, "Skills are required (comma separated)"),
}).refine(
  (data) => !data.password || (data.currentPassword && data.currentPassword.length > 0),
  { message: "Current password is required to change your password", path: ["currentPassword"] }
);

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const UpdateFreelancerProfile = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(updateFreelancerSchema),
  });

  // Session se freelancer lo, profile se current name/skills pre-fill karo
  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    const loadProfile = async () => {
      try {
        const res = await getFreelancerProfileAxiosFunction(session._id);
        const freelancer = res.data.freelancer || session;
        setValue("name", freelancer.name || "");
        setValue("skills", Array.isArray(freelancer.skills) ? freelancer.skills.join(", ") : "");
      } catch (err) {
        // Profile load na ho to session se hi pre-fill kar do
        setValue("name", session.name || "");
        setValue("skills", Array.isArray(session.skills) ? session.skills.join(", ") : "");
      }
    };

    loadProfile();
  }, [navigate, setValue]);

  const handleUpdateSubmit = async (data) => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      // Skills ko comma-separated string se array mein convert kar rahe hain taake database mein save ho sake
      const payload = {
        name: data.name,
        skills: data.skills.split(",").map((s) => s.trim()).filter(Boolean),
      };
      // Password sirf tab bhejo jab user ne naya password likha ho
      if (data.password) {
        payload.password = data.password;
        payload.currentPassword = data.currentPassword;
      }

      // Backend route: PUT /freelancer/update/:freelancerId
      const response = await updateFreelancerProfileAxiosFunction(session._id, payload);

      setServerMessage(response.data.message || "Freelancer profile updated successfully");

      // Session update karo taake dashboard par naya name/skills dikhein
      const updated = response.data.freelancer || { ...session, name: payload.name, skills: payload.skills };
      sessionStorage.setItem("trustflow_freelancer", JSON.stringify(updated));
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while updating profile");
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
              Freelancer Portal
            </span>
            <h3 className="fw-bold text-dark">Update Name, Password & Skills</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleUpdateSubmit)}>

            {/* Freelancer Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Freelancer Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-danger small">{errors.name.message}</span>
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

            {/* Password */}
            <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Leave blank to keep current password"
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
