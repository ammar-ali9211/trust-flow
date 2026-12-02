import React, { useState, useEffect } from 'react';
import './AdminStyle.css';
import { useNavigate, Link } from "react-router-dom";
import { getAdminStatsAxiosFunction, getAllFeedbacksAxiosFunction, getAllDisputesAxiosFunction, getAllUsersAxiosFunction, deleteUserAxiosFunction } from "../Services/AdminApi.js";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Tabs: 'stats' | 'feedbacks' | 'disputes' | 'users'
  const [activeTab, setActiveTab] = useState("stats");

  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stats (GET /admin/stats) — sirf backend se aane wale numbers, koi hardcoded value nahi
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);

  // Feedbacks (GET /admin/feedbacks)
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  // Disputes (GET /admin/disputes)
  const [disputes, setDisputes] = useState([]);
  const [disputeLoading, setDisputeLoading] = useState(false);

  // Users (GET /admin/users)
  const [clients, setClients] = useState([]);
  const [freelancers, setFreelancers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  // Admin session guard — login na ho to /admin (login) par bhej do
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

  // Stats load karo (dashboard khulte hi)
  useEffect(() => {
    const fetchStats = async () => {
      setStatsLoading(true);
      setServerError("");
      try {
        const res = await getAdminStatsAxiosFunction();
        setStats(res.data);
      } catch (err) {
        setServerError(err.response?.data?.message || "Error loading stats");
      } finally {
        setStatsLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Tab ke hisaab se data load karo
  useEffect(() => {
    if (activeTab === "feedbacks") fetchFeedbacks();
    if (activeTab === "disputes") fetchDisputes();
    if (activeTab === "users") fetchUsers();
  }, [activeTab]);

  const fetchFeedbacks = async () => {
    setFeedbackLoading(true);
    try {
      const res = await getAllFeedbacksAxiosFunction();
      setFeedbacks(res.data.feedbacks || []);
    } catch (err) {
      setServerError(err.response?.data?.message || "Error fetching feedbacks");
    } finally {
      setFeedbackLoading(false);
    }
  };

  const fetchDisputes = async () => {
    setDisputeLoading(true);
    try {
      const res = await getAllDisputesAxiosFunction();
      setDisputes(res.data.disputes || []);
    } catch (err) {
      setServerError(err.response?.data?.message || "Error fetching disputes");
    } finally {
      setDisputeLoading(false);
    }
  };

  const fetchUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await getAllUsersAxiosFunction();
      setClients(res.data.clients || []);
      setFreelancers(res.data.freelancers || []);
    } catch (err) {
      setServerError(err.response?.data?.message || "Error fetching users");
    } finally {
      setUsersLoading(false);
    }
  };

  // User delete karo (confirm karke), phir list refresh karo
  const handleDeleteUser = async (role, id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name || "this user"} (${role})?`)) {
      return;
    }
    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await deleteUserAxiosFunction(role, id);
      setServerMessage(res.data.message || "User deleted successfully");
      fetchUsers();
    } catch (err) {
      setServerError(err.response?.data?.message || "Error deleting user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers },
    { label: "Total Clients", value: stats?.totalClients },
    { label: "Total Freelancers", value: stats?.totalFreelancers },
    { label: "Total Contracts", value: stats?.totalContracts },
    { label: "Total Escrow Amount", value: stats ? `$${stats.totalEscrowAmount}` : undefined },
    { label: "Open Disputes", value: stats?.openDisputes },
    { label: "Total Feedbacks", value: stats?.totalFeedbacks },
  ];

  return (
    <div className="container-fluid min-vh-100 bg-light py-5 px-4">
      {/* Top Header Banner */}
      <header className="card border-0 shadow-sm p-4 mb-4 rounded-4 bg-white">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge text-dark border border-warning px-3 py-2 rounded-pill fw-bold mb-3 fs-6 bg-brand-light-yellow">
              Super Admin Control Center
            </span>
            <h1 className="display-6 fw-bold text-dark mb-2">
              Welcome Back, Administrator
            </h1>
            <p className="text-secondary mb-0">
              Monitor platform stats, review feedbacks, manage users, and handle disputes.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <button
              onClick={handleLogout}
              className="btn btn-outline-dark btn-sm fw-bold px-3 py-2 rounded-3 shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Server Response Messages */}
      {serverMessage && (
        <div className="alert alert-success py-2 text-center small" role="alert">
          {serverMessage}
        </div>
      )}
      {serverError && (
        <div className="alert alert-danger py-2 text-center small" role="alert">
          {serverError}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mb-4 d-flex gap-2 flex-wrap">
        <button
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "stats" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("stats")}
        >
          Stats
        </button>
        <button
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "feedbacks" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("feedbacks")}
        >
          Feedbacks
        </button>
        <button
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "disputes" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("disputes")}
        >
          Disputes
        </button>
        <button
          className={`btn fw-bold px-4 py-2 rounded-3 ${activeTab === "users" ? "btn-dark" : "btn-outline-dark"}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
      </div>

      {/* TAB 1: STATS (GET /admin/stats) */}
      {activeTab === "stats" && (
        <>
          {statsLoading ? (
            <p className="text-center py-4">Loading stats...</p>
          ) : (
            <section className="row g-4 mb-4">
              {statCards.map((card) => (
                <div className="col-md-3" key={card.label}>
                  <div className="card h-100 border-0 shadow-sm p-4 rounded-4">
                    <h6 className="text-secondary fw-semibold small mb-1">{card.label}</h6>
                    <h3 className="fw-bold text-dark mb-0">
                      {card.value === undefined || card.value === null ? "0" : card.value}
                    </h3>
                  </div>
                </div>
              ))}
            </section>
          )}

          <div className="row g-4">
            <section className="col-lg-4">
              <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
                <h4 className="fw-bold text-dark mb-4">Quick Management</h4>
                <div className="d-grid gap-2">
                  <button onClick={() => setActiveTab("users")} className="btn btn-outline-dark fw-bold rounded-3 py-2">
                    Manage Users
                  </button>
                  <button onClick={() => setActiveTab("disputes")} className="btn btn-outline-dark fw-bold rounded-3 py-2">
                    Review Disputes
                  </button>
                  <button onClick={() => setActiveTab("feedbacks")} className="btn btn-outline-dark fw-bold rounded-3 py-2">
                    View Feedbacks
                  </button>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      {/* TAB 2: FEEDBACKS (GET /admin/feedbacks) */}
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
                    <th>User Role</th>
                    <th>Category</th>
                    <th>Subject</th>
                    <th>Description</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbacks.map((fb, index) => (
                    <tr key={fb._id || index}>
                      <td><span className="badge bg-secondary">{fb.userRole || "-"}</span></td>
                      <td>{fb.issueCategory || "-"}</td>
                      <td>{fb.subject || "-"}</td>
                      <td>{fb.description || "-"}</td>
                      <td>{fb.createdAt ? new Date(fb.createdAt).toLocaleDateString() : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DISPUTES (GET /admin/disputes) */}
      {activeTab === "disputes" && (
        <div className="card border-0 shadow-sm p-4 rounded-4">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h3 className="fw-bold text-dark mb-0">Disputes</h3>
            <Link to="/admin/dispute-resolution" className="btn btn-dark btn-sm fw-bold px-3 py-2 rounded-3">
              Resolve a Dispute
            </Link>
          </div>
          {disputeLoading ? (
            <p className="text-center py-4">Loading disputes...</p>
          ) : disputes.length === 0 ? (
            <p className="text-muted">No disputes found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Dispute</th>
                    <th>Contract</th>
                    <th>Status</th>
                    <th>Resolution Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {disputes.map((d) => (
                    <tr key={d._id}>
                      <td title={d._id}>{(d._id ? "#" + String(d._id).slice(-6).toUpperCase() : "—")}</td>
                      <td title={d.contractId || ""}>{(d.contractId ? "#" + String(d.contractId).slice(-6).toUpperCase() : "—")}</td>
                      <td><span className="badge bg-secondary">{d.status || "-"}</span></td>
                      <td>{d.resolutionNotes || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: USERS (GET /admin/users + DELETE /admin/delete-user/:role/:id) */}
      {activeTab === "users" && (
        <div className="card border-0 shadow-sm p-4 rounded-4">
          <h3 className="fw-bold text-dark mb-4">Users</h3>
          {usersLoading ? (
            <p className="text-center py-4">Loading users...</p>
          ) : clients.length === 0 && freelancers.length === 0 ? (
            <p className="text-muted">No users found.</p>
          ) : (
            <>
              <h5 className="fw-bold text-dark mb-3">Clients ({clients.length})</h5>
              {clients.length === 0 ? (
                <p className="text-muted">No clients found.</p>
              ) : (
                <div className="table-responsive mb-4">
                  <table className="table align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Industry</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((user) => (
                        <tr key={user._id}>
                          <td>{user.name || "-"}</td>
                          <td>{user.email || "-"}</td>
                          <td>{user.industry || "-"}</td>
                          <td>
                            <button
                              onClick={() => handleDeleteUser("client", user._id, user.name)}
                              disabled={isSubmitting}
                              className="btn btn-danger btn-sm fw-bold rounded-3"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <h5 className="fw-bold text-dark mb-3">Freelancers ({freelancers.length})</h5>
              {freelancers.length === 0 ? (
                <p className="text-muted">No freelancers found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {freelancers.map((user) => (
                        <tr key={user._id}>
                          <td>{user.name || "-"}</td>
                          <td>{user.email || "-"}</td>
                          <td>
                            <button
                              onClick={() => handleDeleteUser("freelancer", user._id, user.name)}
                              disabled={isSubmitting}
                              className="btn btn-danger btn-sm fw-bold rounded-3"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
