import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod schema for Client Profile Update (Name & Password)
const updateClientSchema = z.object({
  clientId: z.string().min(1, "Client ID is required"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'updateProfile', 'deleteProfile'
  
  // States for API feedback
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [deleteId, setDeleteId] = useState("");

  // React Hook Form for Profile Update
  const { 
    register: regProfile, 
    handleSubmit: handleProfileSubmit, 
    formState: { errors: profileErrors, isSubmitting: profileSubmitting } 
  } = useForm({
    resolver: zodResolver(updateClientSchema),
  });

  // API Call: Update Client Profile
  const onProfileUpdateSubmit = async (data) => {
    setMsg(""); setErr("");
    try {
      const { clientId, ...updateData } = data;
      const res = await axios.put(`http://localhost:3000/api/client/update/${clientId}`, updateData);
      setMsg(res.data.message || "Client profile updated successfully!");
    } catch (error) {
      setErr(error.response?.data?.message || "Error updating profile");
    }
  };

  // API Call: Delete Client Profile
  const handleDeleteProfile = async (e) => {
    e.preventDefault();
    setMsg(""); setErr("");
    try {
      const res = await axios.delete(`http://localhost:3000/api/client/delete/${deleteId}`);
      setMsg(res.data.message || "Client profile deleted successfully!");
      setDeleteId("");
    } catch (error) {
      setErr(error.response?.data?.message || "Error deleting profile");
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">
        
        {/* Top Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom bg-white p-4 rounded-4 shadow-sm">
          <div>
            <span className="badge text-dark mb-1 px-3 py-1 rounded-pill fw-bold bg-brand-yellow">
              Client Portal
            </span>
            <h2 className="fw-bold text-dark mb-0">Client Workspace</h2>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small fw-semibold">Logged in as: <span className="text-dark">Ammar</span></span>
            <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: '40px', height: '40px' }}>
              AM
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-4 d-flex gap-2 flex-wrap">
          <button 
            className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "overview" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setActiveTab("overview")}
          >
            Dashboard Overview
          </button>
          <button 
            className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "updateProfile" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setActiveTab("updateProfile")}
          >
            Update Name & Password
          </button>
          <button 
            className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "deleteProfile" ? "btn-danger text-white" : "btn-outline-danger"}`}
            onClick={() => setActiveTab("deleteProfile")}
          >
            Delete Profile
          </button>
        </div>

        {/* Feedbacks Alerts */}
        {msg && <div className="alert alert-success py-2 text-center">{msg}</div>}
        {err && <div className="alert alert-danger py-2 text-center">{err}</div>}

        {/* TAB 1: OVERVIEW WORKSPACE */}
        {activeTab === "overview" && (
          <>
            {/* Statistics Metric Cards */}
            <div className="row g-4 mb-4">
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-warning">
                  <span className="text-muted small fw-semibold">Total Spent (Escrow Funded)</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">$5,120.00</h3>
                  <small className="text-muted mt-1">Across active contracts</small>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-success">
                  <span className="text-muted small fw-semibold">Active Projects</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">2 Projects</h3>
                  <small className="text-success mt-1 fw-semibold">In progress</small>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-primary">
                  <span className="text-muted small fw-semibold">Completed Hires</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">8 Hires</h3>
                  <small className="text-muted mt-1">Successfully finished</small>
                </div>
              </div>
            </div>

            {/* Main Content Sections */}
            <div className="row g-4">
              <div className="col-12">
                <div className="card shadow-sm border-0 rounded-3 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold text-dark mb-0">Active Contracts & Freelancers Hired</h5>
                    <button onClick={() => setActiveTab("updateProfile")} className="btn btn-sm btn-outline-dark fw-semibold">Update Profile</button>
                  </div>
                  <div className="table-responsive">
                    <table className="table align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Contract ID & Title</th>
                          <th>Freelancer</th>
                          <th>Budget</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="fw-bold text-dark">#CTR-5041</div>
                            <div className="text-muted small">Full-Stack Web App Development</div>
                          </td>
                          <td className="small fw-semibold">Ali Khan</td>
                          <td>$1,200.00</td>
                          <td><span className="badge bg-warning text-dark">In Progress</span></td>
                          <td><button className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2">Review Work</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: UPDATE PROFILE (Name & Password) */}
        {activeTab === "updateProfile" && (
          <div className="row justify-content-center">
            <div className="col-md-8 card shadow-sm border-0 p-4 rounded-3">
              <h4 className="fw-bold text-dark mb-3">Update Name & Password</h4>
              <form onSubmit={handleProfileSubmit(onProfileUpdateSubmit)}>
                
                {/* Client ID */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Client ID (MongoDB ID)</label>
                  <input type="text" className="form-control" placeholder="Enter client ID" {...regProfile("clientId")} />
                  {profileErrors.clientId && <span className="text-danger small">{profileErrors.clientId.message}</span>}
                </div>

                {/* Client Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">New Client Name</label>
                  <input type="text" className="form-control" placeholder="e.g. Ammar" {...regProfile("name")} />
                  {profileErrors.name && <span className="text-danger small">{profileErrors.name.message}</span>}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">New Password</label>
                  <input type="password" className="form-control" placeholder="Enter new password" {...regProfile("password")} />
                  {profileErrors.password && <span className="text-danger small">{profileErrors.password.message}</span>}
                </div>

                <button type="submit" disabled={profileSubmitting} className="btn btn-dark w-100 py-2 fw-bold rounded-3">
                  {profileSubmitting ? "Updating..." : "Update Profile"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: DELETE PROFILE */}
        {activeTab === "deleteProfile" && (
          <div className="row justify-content-center">
            <div className="col-md-6 card shadow-sm border-0 p-4 rounded-3">
              <h4 className="fw-bold text-danger mb-3">Delete Client Profile</h4>
              <form onSubmit={handleDeleteProfile}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Client ID</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter Client ID to delete" 
                    value={deleteId}
                    onChange={(e) => setDeleteId(e.target.value)}
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-danger w-100 py-2 fw-bold rounded-3">
                  Permanently Delete Profile
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ClientDashboard;