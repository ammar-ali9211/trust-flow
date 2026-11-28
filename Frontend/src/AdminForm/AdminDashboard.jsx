import React, { useState, useEffect } from 'react';
import './AdminStyle.css';
import axios from 'axios';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Dispute Validation Schema (Aapke sample ke mutabiq)
const disputeSchema = z.object({
  disputeId: z.string().min(1, "Dispute ID is required"),
  status: z.string().min(1, "Please select a resolution status"),
  adminNotes: z.string().min(5, "Admin notes must be at least 5 characters"),
});

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'feedbacks', 'deleteUser', 'disputes'
  
  // State for Customer Feedbacks (customerFeedbackController)
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  // State for Delete User (deleteController)
  const [deleteRole, setDeleteRole] = useState("client");
  const [deleteId, setDeleteId] = useState("");
  const [deleteMsg, setDeleteMsg] = useState("");
  const [deleteErr, setDeleteErr] = useState("");

  // State for Dispute Resolution (updateDisputeController)
  const [disputeMsg, setDisputeMsg] = useState("");
  const [disputeErr, setDisputeErr] = useState("");

  const { 
    register, 
    handleSubmit, 
    reset: resetDisputeForm,
    formState: { errors: disputeErrors, isSubmitting: disputeSubmitting } 
  } = useForm({
    resolver: zodResolver(disputeSchema),
  });

  // Fetch Feedbacks when tab is selected
  useEffect(() => {
    if (activeTab === "feedbacks") {
      fetchFeedbacks();
    }
  }, [activeTab]);

  const fetchFeedbacks = async () => {
    setFeedbackLoading(true);
    try {
      const res = await axios.get("http://localhost:3000/api/admin/feedbacks");
      setFeedbacks(res.data.feedbacks || []);
    } catch (err) {
      console.error("Error fetching feedbacks", err);
    } finally {
      setFeedbackLoading(false);
    }
  };

  // Handle User Deletion
  const handleDeleteUserSubmit = async (e) => {
    e.preventDefault();
    setDeleteMsg("");
    setDeleteErr("");
    try {
      const res = await axios.delete(`http://localhost:3000/api/admin/delete-user/${deleteRole}/${deleteId}`);
      setDeleteMsg(res.data.message || "User deleted successfully");
      setDeleteId("");
    } catch (err) {
      setDeleteErr(err.response?.data?.message || "Error deleting user");
    }
  };

  // Handle Dispute Update
  const handleDisputeSubmit = async (data) => {
    setDisputeMsg("");
    setDisputeErr("");
    try {
      const { disputeId, ...updatePayload } = data;
      const res = await axios.put(`http://localhost:3000/api/admin/update-dispute/${disputeId}`, updatePayload);
      setDisputeMsg(res.data.message || "Dispute updated successfully");
      resetDisputeForm();
    } catch (err) {
      setDisputeErr(err.response?.data?.message || "Error updating dispute");
    }
  };

  return (
    <div className="container-fluid min-vh-100 bg-light py-5 px-4">
      {/* Top Header Banner */}
      <header className="card border-0 shadow-sm p-4 mb-4 rounded-4 bg-white">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge text-dark border border-warning px-3 py-2 rounded-pill fw-bold mb-3 fs-6 bg-brand-light-yellow">
              ⚡ Super Admin Control Center
            </span>
            <h1 className="display-6 fw-bold text-dark mb-2">
              Welcome Back, Administrator
            </h1>
            <p className="text-secondary mb-0">
              Monitor platform volume, review escrow statuses, manage feedbacks, and handle active system disputes seamlessly.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <div className="d-inline-flex align-items-center gap-3 bg-light p-3 rounded-4 border">
              <div>
                <span className="text-muted small d-block text-start">Platform Status</span>
                <span className="fw-bold text-success fs-6">● Fully Operational</span>
              </div>
              <button 
                onClick={() => setActiveTab("overview")}
                className="btn btn-dark btn-sm fw-bold px-3 py-2 rounded-3 shadow-sm border-0"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs for Controllers Integration */}
      <div className="mb-4 d-flex gap-2 flex-wrap">
        <button 
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "overview" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview Metrics
        </button>
        <button 
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "feedbacks" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("feedbacks")}
        >
          Customer Feedbacks
        </button>
        <button 
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "deleteUser" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("deleteUser")}
        >
          User Management (Delete)
        </button>
        <button 
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "disputes" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("disputes")}
        >
          Dispute Resolution
        </button>
      </div>

      {/* TAB 1: OVERVIEW METRICS & ACTIVITY */}
      {activeTab === "overview" && (
        <>
          <section className="row g-4 mb-4">
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 bg-light text-dark fw-bold fs-4 shadow-sm" style={{ width: '50px', height: '50px' }}>💰</div>
                <h6 className="text-secondary fw-semibold small mb-1">Total Platform Volume</h6>
                <h3 className="fw-bold text-dark mb-0">$142,850</h3>
                <span className="text-success small mt-2 d-block fw-semibold">↑ 12.5% from last month</span>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 bg-light text-dark fw-bold fs-4 shadow-sm" style={{ width: '50px', height: '50px' }}>🔒</div>
                <h6 className="text-secondary fw-semibold small mb-1">Active Escrow Funds</h6>
                <h3 className="fw-bold text-dark mb-0">$38,400</h3>
                <span className="text-muted small mt-2 d-block">Locked securely in contracts</span>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 bg-light text-dark fw-bold fs-4 shadow-sm" style={{ width: '50px', height: '50px' }}>⚠️</div>
                <h6 className="text-secondary fw-semibold small mb-1">Open Disputes</h6>
                <h3 className="fw-bold text-danger mb-0">6 Cases</h3>
                <button onClick={() => setActiveTypeTab("disputes")} className="text-danger small mt-2 d-block fw-bold text-decoration-underline bg-transparent border-0 p-0 text-start">
                  Review open cases →
                </button>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                <div className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 bg-light text-dark fw-bold fs-4 shadow-sm" style={{ width: '50px', height: '50px' }}>👥</div>
                <h6 className="text-secondary fw-semibold small mb-1">Verified Users</h6>
                <h3 className="fw-bold text-dark mb-0">1,420</h3>
                <span className="text-success small mt-2 d-block fw-semibold">↑ 84 new this week</span>
              </div>
            </div>
          </section>

          <div className="row g-4">
            <section className="col-lg-8">
              <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
                <h4 className="fw-bold text-dark mb-4">Live Platform Activity Feed</h4>
                <div className="d-flex flex-column gap-3">
                  <div className="p-3 bg-light rounded-4 d-flex justify-content-between align-items-center border">
                    <div>
                      <h6 className="fw-bold text-dark mb-1">New Escrow Deposit Created</h6>
                      <p className="text-secondary small mb-0">Client deposited funds for active contract</p>
                    </div>
                    <span className="badge bg-success px-3 py-2 rounded-pill">Secured</span>
                  </div>
                  <div className="p-3 bg-light rounded-4 d-flex justify-content-between align-items-center border">
                    <div>
                      <h6 className="fw-bold text-dark mb-1">Dispute Flagged</h6>
                      <p className="text-secondary small mb-0">Case opened between freelancer & client</p>
                    </div>
                    <span className="badge bg-danger px-3 py-2 rounded-pill">Action Needed</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="col-lg-4">
              <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
                <h4 className="fw-bold text-dark mb-4">Quick Management</h4>
                <div className="d-grid gap-2">
                  <button onClick={() => setActiveTab("deleteUser")} className="btn btn-outline-dark fw-bold rounded-3 py-2">
                    Manage & Delete Users
                  </button>
                  <button onClick={() => setActiveTab("disputes")} className="btn btn-outline-dark fw-bold rounded-3 py-2">
                    Resolve Disputes
                  </button>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      {/* TAB 2: CUSTOMER FEEDBACKS (`customerFeedbackController`) */}
      {activeTab === "feedbacks" && (
        <div className="card border-0 shadow-sm p-4 rounded-4">
          <h3 className="fw-bold text-dark mb-4">Customer Feedbacks</h3>
          {feedbackLoading ? (
            <p className="text-center py-4">Loading feedbacks...</p>
          ) : feedbacks.length === 0 ? (
            <p className="text-muted">No feedbacks found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>User Type</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbacks.map((fb, index) => (
                    <tr key={index}>
                      <td><span className="badge bg-secondary">{fb.userType || 'Client'}</span></td>
                      <td>⭐ {fb.rating} / 5</td>
                      <td>{fb.comment}</td>
                      <td>{new Date(fb.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: USER MANAGEMENT / DELETE (`deleteController`) */}
      {activeTab === "deleteUser" && (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h3 className="fw-bold text-danger mb-3">Delete User By ID</h3>
              <form onSubmit={handleDeleteUserSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Select Role</label>
                  <select 
                    className="form-select"
                    value={deleteRole} 
                    onChange={(e) => setDeleteRole(e.target.value)}
                  >
                    <option value="client">Client</option>
                    <option value="freelancer">Freelancer</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">User MongoDB ID</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter User ID..."
                    value={deleteId}
                    onChange={(e) => setDeleteId(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-danger w-100 py-2 fw-bold rounded-3">
                  Delete User Account
                </button>
              </form>
              {deleteMsg && <div className="alert alert-success mt-3 py-2 text-center small">{deleteMsg}</div>}
              {deleteErr && <div className="alert alert-danger mt-3 py-2 text-center small">{deleteErr}</div>}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DISPUTE RESOLUTION (`updateDisputeController`) */}
      {activeTab === "disputes" && (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h3 className="fw-bold text-dark mb-3">Dispute Resolution Management</h3>
              <form onSubmit={handleSubmit(handleDisputeSubmit)}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Dispute ID</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter Dispute ID"
                    {...register("disputeId")}
                  />
                  {disputeErrors.disputeId && <span className="text-danger small">{disputeErrors.disputeId.message}</span>}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Resolution Status</label>
                  <select className="form-select" {...register("status")}>
                    <option value="">Select Status</option>
                    <option value="under_review">Under Review</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  {disputeErrors.status && <span className="text-danger small">{disputeErrors.status.message}</span>}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Admin Internal Notes / Summary</label>
                  <textarea 
                    className="form-control" 
                    rows="3" 
                    placeholder="Write summary..."
                    {...register("adminNotes")}
                  ></textarea>
                  {disputeErrors.adminNotes && <span className="text-danger small">{disputeErrors.adminNotes.message}</span>}
                </div>

                <button 
                  type="submit" 
                  disabled={disputeSubmitting}
                  className="btn btn-dark w-100 py-2 fw-bold rounded-3"
                >
                  Update Dispute Case
                </button>
              </form>
              {disputeMsg && <div className="alert alert-success mt-3 py-2 text-center small">{disputeMsg}</div>}
              {disputeErr && <div className="alert alert-danger mt-3 py-2 text-center small">{disputeErr}</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;