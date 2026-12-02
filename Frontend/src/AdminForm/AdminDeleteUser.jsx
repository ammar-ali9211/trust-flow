import React, { useState, useEffect } from 'react';
import './AdminStyle.css';
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAllUsersAxiosFunction, deleteUserAxiosFunction } from "../Services/AdminApi.js";

// Zod Validation Schema
const deleteUserSchema = z.object({
  role: z.string().min(1, "Please select a user role"),
  userId: z.string().min(1, "User ID is required"),
});

const AdminDeleteUser = () => {
  const navigate = useNavigate();
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Users list (GET /admin/users) — list se user chuno, form khud bhar jata hai
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(deleteUserSchema),
    defaultValues: {
      role: "",
      userId: "",
    }
  });

  // Admin session guard — login na ho (session ya token na ho)
  // to /admin (login) par bhej do. AdminDashboard jaisa hi check.
  useEffect(() => {
    if (!sessionStorage.getItem("trustflow_admin") || !sessionStorage.getItem("adminToken")) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("trustflow_admin");
    sessionStorage.removeItem("adminToken");
    navigate("/admin");
  };

  const fetchUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await getAllUsersAxiosFunction();
      const allUsers = [
        ...(res.data.clients || []).map((u) => ({ ...u, role: "client" })),
        ...(res.data.freelancers || []).map((u) => ({ ...u, role: "freelancer" })),
      ];
      setUsers(allUsers);
    } catch (err) {
      setServerError(err.response?.data?.message || "Error fetching users");
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // List se user chuno — role + userId form mein bhar do
  const handleUserSelect = (userId) => {
    const user = users.find((u) => u._id === userId);
    if (user) {
      setValue("role", user.role);
      setValue("userId", user._id);
    }
  };

  const handleDeleteSubmit = async (data) => {
    if (!window.confirm(`Are you sure you want to delete this ${data.role} (ID: ${data.userId})?`)) {
      return;
    }
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const response = await deleteUserAxiosFunction(data.role, data.userId);
      setServerMessage(response.data.message || "User deleted successfully");
      reset(); // Form fields clear karne ke liye
      fetchUsers(); // List refresh karo
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while deleting user");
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
              Admin Portal
            </span>
            <h3 className="fw-bold text-dark">Delete User Management</h3>
            <button
              onClick={handleLogout}
              className="btn btn-outline-dark btn-sm fw-bold px-3 py-1 rounded-3 mt-2"
            >
              Logout
            </button>
          </div>

          {/* Users list se chuno — GET /admin/users se */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Select User from List</label>
            <select
              className="form-select"
              onChange={(e) => handleUserSelect(e.target.value)}
              disabled={usersLoading}
              defaultValue=""
            >
              <option value="">Select a user</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name || u.email} ({u.role}) — {u.email || ""}
                </option>
              ))}
            </select>
            {usersLoading && (
              <span className="text-muted small">Loading users...</span>
            )}
            {!usersLoading && users.length === 0 && (
              <span className="text-muted small">No users found.</span>
            )}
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
