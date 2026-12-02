import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ClientStyle.css';
import { getClientProfileAxiosFunction, getClientContractsAxiosFunction, decideContractAxiosFunction } from "../Services/ClientApi.js";

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [escrowDeposits, setEscrowDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  // Session guard: no stored client -> login page
  useEffect(() => {
    let stored = null;
    try {
      stored = JSON.parse(sessionStorage.getItem("trustflow_client"));
    } catch {
      stored = null;
    }
    if (!stored || !stored._id || !sessionStorage.getItem("clientToken")) {
      navigate("/client/sign-in");
      return;
    }
    setClient(stored);
  }, [navigate]);

  // Real data: client profile (escrow deposits) + contracts
  useEffect(() => {
    if (!client || !client._id) return;
    const loadData = async () => {
      setLoading(true);
      setServerError("");
      try {
        const [profileRes, contractsRes] = await Promise.all([
          getClientProfileAxiosFunction(client._id),
          getClientContractsAxiosFunction(client._id),
        ]);
        setEscrowDeposits(profileRes.data.client?.escrowDeposits || []);
        setContracts(contractsRes.data.contracts || []);
      } catch (err) {
        setServerError(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [client]);

  const handleLogout = () => {
    sessionStorage.removeItem("trustflow_client");
    sessionStorage.removeItem("clientToken");
    navigate("/client");
  };

  // Contract Accept / Reject — sirf Pending contract par dikhta hai
  const handleContractDecision = async (contractId, decision) => {
    setServerError("");
    setServerMessage("");
    try {
      const res = await decideContractAxiosFunction(decision, contractId);
      setServerMessage(res.data.message || "Done!");
      const contractsRes = await getClientContractsAxiosFunction(client._id);
      setContracts(contractsRes.data.contracts || []);
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    }
  };

  const totalDeposited = escrowDeposits.reduce(
    (sum, d) => sum + (Number(d.amount) || 0),
    0
  );
  const activeContracts = contracts.filter(
    (c) => ["Active", "Accepted", "Funded", "In Progress", "Under Review", "Revision Requested"].includes(c.status)
  ).length;

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">

        {/* Top Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom bg-white p-4 rounded-4 shadow-sm flex-wrap gap-3">
          <div>
            <span className="badge text-dark mb-1 px-3 py-1 rounded-pill fw-bold bg-brand-yellow">
              Client Portal
            </span>
            <h2 className="fw-bold text-dark mb-0">Client Workspace</h2>
            {client && (
              <small className="text-muted">Welcome, {client.name} ({client.email})</small>
            )}
            {client && (
              <div className="mt-2 small">
                <span className="text-muted">Your account: </span>
                <span className="fw-semibold">{client.email}</span>
                <span className="text-muted"> {(client._id ? "#" + String(client._id).slice(-6).toUpperCase() : "—")}</span>
              </div>
            )}
          </div>
          <div className="d-flex align-items-center gap-3">
            {client && (
              <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: '40px', height: '40px' }}>
                {client.name ? client.name.charAt(0).toUpperCase() : "C"}
              </div>
            )}
            <button onClick={handleLogout} className="btn btn-outline-danger fw-bold px-3 py-2 rounded-3">
              Logout
            </button>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mb-4 d-flex gap-2 flex-wrap">
          <Link to="/client/escrow-deposit" className="btn btn-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">Escrow Deposit</Link>
          <Link to="/client/revision-request" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">Request Revision</Link>
          <Link to="/client/refund-request" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">Refund Request</Link>
          <Link to="/client/work-approval" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">Work Approval</Link>
          <Link to="/client/update-profile" className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 text-decoration-none">Update Profile</Link>
          <Link to="/client/delete-profile" className="btn btn-outline-danger fw-bold px-4 py-2 rounded-3 text-decoration-none">Delete Profile</Link>
        </div>

        {/* Feedbacks */}
        {serverMessage && <div className="alert alert-success py-2 text-center">{serverMessage}</div>}
        {serverError && <div className="alert alert-danger py-2 text-center">{serverError}</div>}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-dark" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-2">Loading your dashboard...</p>
          </div>
        ) : (
          <>
            {/* Statistics Metric Cards (real data only) */}
            <div className="row g-4 mb-4">
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-warning">
                  <span className="text-muted small fw-semibold">Total Deposited (Escrow Funded)</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">${totalDeposited.toFixed(2)}</h3>
                  <small className="text-muted mt-1">{escrowDeposits.length} deposit(s)</small>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-success">
                  <span className="text-muted small fw-semibold">Active Contracts</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">{activeContracts}</h3>
                  <small className="text-success mt-1 fw-semibold">In progress</small>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="card shadow-sm border-0 p-3 rounded-3 border-start border-4 border-primary">
                  <span className="text-muted small fw-semibold">Total Contracts</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">{contracts.length}</h3>
                  <small className="text-muted mt-1">All contracts</small>
                </div>
              </div>
            </div>

            {/* Contracts Section */}
            <div className="row g-4 mb-4">
              <div className="col-12">
                <div className="card shadow-sm border-0 rounded-3 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold text-dark mb-0">My Contracts</h5>
                    <Link to="/client/escrow-deposit" className="btn btn-sm btn-outline-dark fw-semibold text-decoration-none">Escrow Deposit</Link>
                  </div>
                  {contracts.length === 0 ? (
                    <p className="text-muted text-center py-3 mb-0">No contracts yet</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table align-middle mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Contract Title</th>
                            <th>Freelancer</th>
                            <th>Budget</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contracts.map((contract) => (
                            <tr key={contract._id}>
                              <td>
                                <div className="fw-bold text-dark">{contract.contractTitle}</div>
                                <div className="text-muted small" title={contract._id}>{(contract._id ? "#" + String(contract._id).slice(-6).toUpperCase() : "—")}</div>
                                {contract.latestSubmission?.deliverableLink && (
                                  <div className="mt-1">
                                    <a href={contract.latestSubmission.deliverableLink} target="_blank" rel="noreferrer" className="small fw-semibold">View Delivery</a>
                                    {contract.latestSubmission.notes && (
                                      <div className="text-muted small">{contract.latestSubmission.notes}</div>
                                    )}
                                  </div>
                                )}
                                {contract.status === "Revision Requested" && contract.revisionNotes && (
                                  <div className="text-muted small mt-1">Revision notes: {contract.revisionNotes}</div>
                                )}
                              </td>
                              <td className="small fw-semibold">{contract.freelancerName || contract.freelancerId || "—"}</td>
                              <td>${Number(contract.amount || 0).toFixed(2)}</td>
                              <td><span className="badge bg-warning text-dark">{contract.status || "—"}</span></td>
                              <td>
                                {contract.status === "Pending" ? (
                                  <div className="d-flex gap-1">
                                    <button onClick={() => handleContractDecision(contract._id, "accept")} className="btn btn-sm btn-success px-3 py-1 fw-bold rounded-2">Accept</button>
                                    <button onClick={() => handleContractDecision(contract._id, "reject")} className="btn btn-sm btn-outline-danger px-3 py-1 fw-bold rounded-2">Reject</button>
                                  </div>
                                ) : contract.status === "Accepted" ? (
                                  <Link to="/client/escrow-deposit" className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2 text-decoration-none">Deposit Escrow</Link>
                                ) : contract.status === "Under Review" ? (
                                  <Link to="/client/work-approval" className="btn btn-sm btn-dark px-3 py-1 fw-bold rounded-2 text-decoration-none">Review Work</Link>
                                ) : contract.status === "Approved" ? (
                                  <span className="badge bg-success">Paid</span>
                                ) : contract.status === "Rejected" ? (
                                  <span className="badge bg-danger">Rejected</span>
                                ) : (
                                  <span className="text-muted small">Waiting for work</span>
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

            {/* Escrow Deposits Section */}
            <div className="row g-4">
              <div className="col-12">
                <div className="card shadow-sm border-0 rounded-3 p-4">
                  <h5 className="fw-bold text-dark mb-3">My Escrow Deposits</h5>
                  {escrowDeposits.length === 0 ? (
                    <p className="text-muted text-center py-3 mb-0">No escrow deposits yet</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table align-middle mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Contract</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {escrowDeposits.map((deposit, index) => (
                            <tr key={deposit.contractId || index}>
                              <td className="small fw-semibold" title={deposit.contractId}>{(contracts.find((c) => String(c._id) === String(deposit.contractId))?.contractTitle || "Contract") + " " + (deposit.contractId ? "#" + String(deposit.contractId).slice(-6).toUpperCase() : "—")}</td>
                              <td>${Number(deposit.amount || 0).toFixed(2)}</td>
                              <td><span className="badge bg-success">{deposit.status || "—"}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ClientDashboard;
