import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod schema for Contract Creation (`addContractController`)
const contractSchema = z.object({
  clientId: z.string().min(1, "Client ID is required"),
  freelancerId: z.string().min(1, "Freelancer ID is required"),
  terms: z.string().min(10, "Terms must be at least 10 characters"),
  budget: z.string().min(1, "Budget is required"),
});

// Zod schema for Profile Update (Name, Password, & Skills)
const updateProfileSchema = z.object({
  freelancerId: z.string().min(1, "Freelancer ID is required"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  skills: z.string().min(2, "Skills are required (comma separated)"),
});

const FreelancerDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'updateProfile', 'deleteProfile', 'contracts'
  
  // States for API feedback
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [deleteId, setDeleteId] = useState("");

  // React Hook Form for Contracts
  const { 
    register: regContract, 
    handleSubmit: handleContractSubmit, 
    reset: resetContract,
    formState: { errors: contractErrors, isSubmitting: contractSubmitting } 
  } = useForm({
    resolver: zodResolver(contractSchema),
  });

  // React Hook Form for Profile Update
  const { 
    register: regProfile, 
    handleSubmit: handleProfileSubmit, 
    formState: { errors: profileErrors, isSubmitting: profileSubmitting } 
  } = useForm({
    resolver: zodResolver(updateProfileSchema),
  });

  // API Call: Create Contract (`addContract`)
  const onContractSubmit = async (data) => {
    setMsg(""); setErr("");
    try {
      const payload = { ...data, budget: Number(data.budget) };
      const res = await axios.post("http://localhost:3000/api/freelancer/contract", payload);
      setMsg(res.data.message || "Contract created successfully!");
      resetContract();
    } catch (error) {
      setErr(error.response?.data?.message || "Error creating contract");
    }
  };

  // API Call: Update Profile (`updateFreelancerProfile`) - Name, Password & Skills
  const onProfileUpdateSubmit = async (data) => {
    setMsg(""); setErr("");
    try {
      const { freelancerId, skills, ...rest } = data;
      
      // Skills ko comma-separated string se array mein convert kar rahe hain
      const formattedData = {
        ...rest,
        skills: skills.split(",").map(s => s.trim())
      };

      const res = await axios.put(`http://localhost:3000/api/freelancer/update/${freelancerId}`, formattedData);
      setMsg(res.data.message || "Profile updated successfully!");
    } catch (error) {
      setErr(error.response?.data?.message || "Error updating profile");
    }
  };

  // API Call: Delete Profile (`deleteFreelancerProfile`)
  const handleDeleteProfile = async (e) => {
    e.preventDefault();
    setMsg(""); setErr("");
    try {
      const res = await axios.delete(`http://localhost:3000/api/freelancer/delete/${deleteId}`);
      setMsg(res.data.message || "Profile deleted successfully!");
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
              Freelancer Portal
            </span>
            <h2 className="fw-bold text-dark mb-0">Freelancer Workspace</h2>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small fw-semibold">Logged in as: <span className="text-dark">Ali Khan</span></span>
            <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: '40px', height: '40px' }}>
              AK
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
            className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "contracts" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setActiveTab("contracts")}
          >
            Create Contract
          </button>
          <button 
            className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "updateProfile" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setActiveTab("updateProfile")}
          >
            Update Profile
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
              <div className="col-12 col-md-3">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-warning">
                  <span className="text-muted small fw-semibold">Escrow Balance (Locked)</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">$2,450.00</h3>
                  <small className="text-muted mt-1">Pending milestone release</small>
                </div>
              </div>
              <div className="col-12 col-md-3">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-success">
                  <span className="text-muted small fw-semibold">Total Earnings (Withdrawn)</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">$14,820.00</h3>
                  <small className="text-success mt-1 fw-semibold">↑ 18% vs last month</small>
                </div>
              </div>
              <div className="col-12 col-md-3">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-primary">
                  <span className="text-muted small fw-semibold">Active Contracts</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">3 Projects</h3>
                  <small className="text-muted mt-1">In progress</small>
                </div>
              </div>
              <div className="col-12 col-md-3">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-info">
                  <span className="text-muted small fw-semibold">Profile Success Score</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">98.5%</h3>
                  <small className="text-success mt-1 fw-semibold">Top Rated Freelancer</small>
                </div>
              </div>
            </div>

            {/* Main Content Sections */}
            <div className="row g-4">
              <div className="col-12 col-lg-8">
                <div className="card shadow-sm border-0 rounded-3 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold text-dark mb-0">Active Contracts & Milestones</h5>
                    <button onClick={() => setActiveTab("contracts")} className="btn btn-sm btn-outline-dark fw-semibold">Create New Contract</button>
                  </div>
                  <div className="table-responsive">
                    <table className="table align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Contract ID & Title</th>
                          <th>Client</th>
                          <th>Escrow Funded</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="fw-bold text-dark">#CTR-1029</div>
                            <div className="text-muted small">E-Commerce UI/UX Redesign</div>
                          </td>
                          <td className="small fw-semibold">Acme Corp</td>
                          <td>$850.00</td>
                          <td><span className="badge bg-warning text-dark">In Progress</span></td>
                          <td><button className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2">Submit Work</button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-4">
                <div className="card shadow-sm border-0 rounded-3 p-4 mb-4">
                  <h5 className="fw-bold text-dark mb-3">Quick Payout Status</h5>
                  <div className="d-flex justify-content-between align-items-center mb-3 p-3 bg-light rounded-3">
                    <div>
                      <span className="text-muted small d-block">Available to Withdraw</span>
                      <h4 className="fw-bold text-dark mb-0">$1,850.00</h4>
                    </div>
                    <button className="btn btn-sm btn-warning fw-bold px-3 py-2 rounded-2 bg-brand-yellow text-dark border-0">Withdraw</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: CREATE CONTRACT (`addContractController`) */}
        {activeTab === "contracts" && (
          <div className="row justify-content-center">
            <div className="col-md-8 card shadow-sm border-0 p-4 rounded-3">
              <h4 className="fw-bold text-dark mb-3">Create New Contract</h4>
              <form onSubmit={handleContractSubmit(onContractSubmit)}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Client ID</label>
                  <input type="text" className="form-control" placeholder="Enter Client ID" {...regContract("clientId")} />
                  {contractErrors.clientId && <span className="text-danger small">{contractErrors.clientId.message}</span>}
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Freelancer ID</label>
                  <input type="text" className="form-control" placeholder="Enter Freelancer ID" {...regContract("freelancerId")} />
                  {contractErrors.freelancerId && <span className="text-danger small">{contractErrors.freelancerId.message}</span>}
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Terms & Description</label>
                  <textarea className="form-control" rows="3" placeholder="Contract terms..." {...regContract("terms")}></textarea>
                  {contractErrors.terms && <span className="text-danger small">{contractErrors.terms.message}</span>}
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Budget ($)</label>
                  <input type="number" className="form-control" placeholder="e.g. 500" {...regContract("budget")} />
                  {contractErrors.budget && <span className="text-danger small">{contractErrors.budget.message}</span>}
                </div>
                <button type="submit" disabled={contractSubmitting} className="btn btn-dark w-100 py-2 fw-bold rounded-3">
                  {contractSubmitting ? "Creating..." : "Create Contract"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: UPDATE PROFILE (`updateFreelancerProfileController`) - Name, Password & Skills */}
        {activeTab === "updateProfile" && (
          <div className="row justify-content-center">
            <div className="col-md-8 card shadow-sm border-0 p-4 rounded-3">
              <h4 className="fw-bold text-dark mb-3">Update Name, Password & Skills</h4>
              <form onSubmit={handleProfileSubmit(onProfileUpdateSubmit)}>
                
                {/* Freelancer ID */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Freelancer ID (MongoDB ID)</label>
                  <input type="text" className="form-control" placeholder="Enter Freelancer ID" {...regProfile("freelancerId")} />
                  {profileErrors.freelancerId && <span className="text-danger small">{profileErrors.freelancerId.message}</span>}
                </div>

                {/* Freelancer Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">New Freelancer Name</label>
                  <input type="text" className="form-control" placeholder="e.g. Ali Khan" {...regProfile("name")} />
                  {profileErrors.name && <span className="text-danger small">{profileErrors.name.message}</span>}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">New Password</label>
                  <input type="password" className="form-control" placeholder="Enter new password" {...regProfile("password")} />
                  {profileErrors.password && <span className="text-danger small">{profileErrors.password.message}</span>}
                </div>

                {/* Skills */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Skills (Comma separated)</label>
                  <input type="text" className="form-control" placeholder="e.g. React, Node.js, MongoDB" {...regProfile("skills")} />
                  {profileErrors.skills && <span className="text-danger small">{profileErrors.skills.message}</span>}
                </div>

                <button type="submit" disabled={profileSubmitting} className="btn btn-dark w-100 py-2 fw-bold rounded-3">
                  {profileSubmitting ? "Updating..." : "Update Profile"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 4: DELETE PROFILE (`deleteFreelancerProfileController`) */}
        {activeTab === "deleteProfile" && (
          <div className="row justify-content-center">
            <div className="col-md-6 card shadow-sm border-0 p-4 rounded-3">
              <h4 className="fw-bold text-danger mb-3">Delete Freelancer Profile</h4>
              <form onSubmit={handleDeleteProfile}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Freelancer ID</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter Freelancer ID to delete" 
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

export default FreelancerDashboard;