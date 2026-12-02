import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { getFreelancerProfileAxiosFunction, getFreelancerContractsAxiosFunction } from "../Services/FreelancerApi.js";

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const FreelancerDashboard = () => {
  const [freelancer, setFreelancer] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id || !sessionStorage.getItem("freelancerToken")) {
      navigate("/freelancers/sign-in");
      return;
    }

    const loadDashboard = async () => {
      try {
        const profileRes = await getFreelancerProfileAxiosFunction(session._id);
        setFreelancer(profileRes.data.freelancer || session);

        const contractsRes = await getFreelancerContractsAxiosFunction(session._id);
        setContracts(contractsRes.data.contracts || []);
      } catch (err) {
        setServerError(err.response?.data?.message || "Server error while loading dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("trustflow_freelancer");
    sessionStorage.removeItem("freelancerToken");
    navigate("/freelancers");
  };

  if (loading) {
    return (
      <div className="container min-vh-100 d-flex justify-content-center align-items-center">
        <p className="text-muted fw-semibold">Loading dashboard...</p>
      </div>
    );
  }

  const withdrawals = freelancer?.withdrawals || [];
  const submissions = freelancer?.submissions || [];
  const skills = freelancer?.skills || [];

  const totalContractAmount = contracts.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
  const pendingWithdrawals = withdrawals
    .filter((w) => !w.status || String(w.status).toLowerCase() === "pending")
    .reduce((sum, w) => sum + (Number(w.amount) || 0), 0);

  const initials = (freelancer?.name || "?")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">

        {/* Top Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom bg-white p-4 rounded-4 shadow-sm flex-wrap gap-3">
          <div>
            <span className="badge text-dark mb-1 px-3 py-1 rounded-pill fw-bold bg-brand-yellow">
              Freelancer Portal
            </span>
            <h2 className="fw-bold text-dark mb-0">Freelancer Workspace</h2>
            {freelancer?.email && (
              <small className="text-muted">{freelancer.email}</small>
            )}
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small fw-semibold">Logged in as: <span className="text-dark">{freelancer?.name || ""}</span></span>
            <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: '40px', height: '40px' }}>
              {initials}
            </div>
            <button onClick={handleLogout} className="btn btn-sm btn-outline-danger fw-bold px-3 py-2 rounded-3">
              Logout
            </button>
          </div>
        </div>

        {serverError && (
          <div className="alert alert-danger py-2 text-center">{serverError}</div>
        )}

        {/* Quick Actions */}
        <div className="mb-4 d-flex gap-2 flex-wrap">
          <Link to="/freelancers/contract-builder" className="btn btn-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">
            Create Contract
          </Link>
          <Link to="/freelancers/work-submission" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">
            Submit Work
          </Link>
          <Link to="/freelancers/payout-withdrawal" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">
            Payout
          </Link>
          <Link to="/freelancers/update-profile" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">
            Update Profile
          </Link>
          <Link to="/freelancers/delete-profile" className="btn btn-outline-danger fw-bold px-4 py-2 rounded-3 text-decoration-none">
            Delete Profile
          </Link>
        </div>

        {/* Statistics Metric Cards (real data only) */}
        <div className="row g-4 mb-4">
          <div className="col-12 col-md-4">
            <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-primary">
              <span className="text-muted small fw-semibold">Total Contracts</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">{contracts.length}</h3>
              <small className="text-muted mt-1">Created by you</small>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-warning">
              <span className="text-muted small fw-semibold">Total Contract Amount</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">${totalContractAmount.toLocaleString()}</h3>
              <small className="text-muted mt-1">Sum of all contracts</small>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-success">
              <span className="text-muted small fw-semibold">Pending Withdrawals</span>
              <h3 className="fw-bold text-dark mt-1 mb-0">${pendingWithdrawals.toLocaleString()}</h3>
              <small className="text-muted mt-1">{submissions.length} work submission(s)</small>
            </div>
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="card shadow-sm border-0 rounded-3 p-4 mb-4">
            <h5 className="fw-bold text-dark mb-3">Your Skills</h5>
            <div className="d-flex gap-2 flex-wrap">
              {skills.map((skill, index) => (
                <span key={index} className="badge bg-light text-dark border px-3 py-2 rounded-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contracts List */}
        <div className="row g-4">
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded-3 p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold text-dark mb-0">My Contracts</h5>
                <Link to="/freelancers/contract-builder" className="btn btn-sm btn-outline-dark fw-semibold text-decoration-none">
                  Create New Contract
                </Link>
              </div>

              {contracts.length === 0 ? (
                <p className="text-muted text-center py-4 mb-0">No contracts yet</p>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Contract Title</th>
                        <th>Client</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contracts.map((contract) => (
                        <tr key={contract._id}>
                          <td className="fw-bold text-dark">
                            {contract.contractTitle}
                            {contract.status === "Revision Requested" && contract.revisionNotes && (
                              <div className="text-muted small fw-normal mt-1">Client revision notes: {contract.revisionNotes}</div>
                            )}
                          </td>
                          <td className="small fw-semibold" title={contract.clientId}>{contract.clientName || contract.clientEmail || (contract.clientId ? "#" + String(contract.clientId).slice(-6).toUpperCase() : "—")}</td>
                          <td>${Number(contract.amount || 0).toLocaleString()}</td>
                          <td>
                            <span className="badge bg-warning text-dark">{contract.status || "pending"}</span>
                          </td>
                          <td>
                            {contract.status === "Pending" ? (
                              <span className="text-muted small">Waiting for client</span>
                            ) : contract.status === "Accepted" ? (
                              <span className="text-muted small">Waiting for escrow</span>
                            ) : contract.status === "Funded" || contract.status === "Active" ? (
                              <Link to="/freelancers/work-submission" className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2 text-decoration-none">
                                Submit Work
                              </Link>
                            ) : contract.status === "Under Review" ? (
                              <span className="text-muted small">Waiting for review</span>
                            ) : contract.status === "Revision Requested" ? (
                              <Link to="/freelancers/work-submission" className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2 text-decoration-none">
                                Resubmit Work
                              </Link>
                            ) : contract.status === "Approved" ? (
                              <Link to="/freelancers/payout-withdrawal" className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2 text-decoration-none">
                                Request Payout
                              </Link>
                            ) : contract.status === "Rejected" ? (
                              <span className="badge bg-danger">Rejected</span>
                            ) : (
                              <span className="text-muted small">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FreelancerDashboard;
