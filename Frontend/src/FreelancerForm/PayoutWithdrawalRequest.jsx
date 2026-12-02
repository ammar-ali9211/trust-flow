import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FreelancerStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getFreelancerProfileAxiosFunction, requestWithdrawalAxiosFunction } from "../Services/FreelancerApi.js";

const withdrawalSchema = z.object({
  amount: z.coerce.number().min(1, "Withdrawal amount must be greater than 0"),
  payoutMethod: z.string().min(1, "Please select a payout method"),
  accountAddress: z.string().min(1, "Account or wallet address is required"),
});

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("trustflow_freelancer"));
  } catch {
    return null;
  }
};

const PayoutWithdrawalRequest = () => {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableBalance, setAvailableBalance] = useState(0);
  const [loadingBalance, setLoadingBalance] = useState(true);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(withdrawalSchema),
  });

  useEffect(() => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    const loadBalance = async () => {
      try {
        // Real available balance: sirf Approved contracts ki raqam
        // minus total withdrawals. Pending / Rejected contracts ki
        // raqam withdraw nahi ho sakti.
        const profileRes = await getFreelancerProfileAxiosFunction(session._id);
        const freelancer = profileRes.data.freelancer || {};
        const contracts = (freelancer.contracts || []).filter((c) => c.status === "Approved");
        const withdrawals = freelancer.withdrawals || [];

        const totalContracts = contracts.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
        const totalWithdrawn = withdrawals.reduce((sum, w) => sum + (Number(w.amount) || 0), 0);
        setAvailableBalance(Math.max(totalContracts - totalWithdrawn, 0));
      } catch (err) {
        setServerError(err.response?.data?.message || "Server error while loading balance");
      } finally {
        setLoadingBalance(false);
      }
    };

    loadBalance();
  }, [navigate]);

  const handleWithdrawalSubmit = async (data) => {
    const session = getSession();
    if (!session || !session._id) {
      navigate("/freelancers/sign-in");
      return;
    }

    if (Number(data.amount) > availableBalance) {
      setServerError(`Withdrawal amount cannot exceed the available balance ($${availableBalance.toLocaleString()}).`);
      return;
    }

    setServerMessage("");
    setServerError("");
    setIsSubmitting(true);
    try {
      const res = await requestWithdrawalAxiosFunction({
        freelancerId: session._id,
        amount: Number(data.amount),
        payoutMethod: data.payoutMethod,
        accountAddress: data.accountAddress,
      });
      setServerMessage(res.data.message || "Withdrawal request submitted successfully!");
      setAvailableBalance((prev) => Math.max(prev - Number(data.amount), 0));
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error while requesting withdrawal");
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
            <h3 className="fw-bold text-dark">Payout / Withdrawal Request</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(handleWithdrawalSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Available Balance ($)</label>
              <input
                type="text"
                className="form-control bg-light"
                value={loadingBalance ? "Loading..." : `$${availableBalance.toLocaleString()}`}
                readOnly
              />
              <small className="text-muted">Approved contracts ki raqam minus total withdrawals.</small>
            </div>

            {!loadingBalance && availableBalance === 0 && (
              <div className="alert alert-warning text-center small" role="alert">
                No approved payments yet — payouts are only available after contracts are approved.
              </div>
            )}

            <div className="mb-3">
              <label className="form-label fw-semibold">Withdrawal Amount ($)</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter amount to withdraw"
                {...register("amount")}
              />
              {errors.amount && (
                <span className="text-danger small">{errors.amount.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Payout Method</label>
              <select className="form-select" {...register("payoutMethod")}>
                <option value="">Select Payout Method</option>
                <option value="bank">Direct Bank Transfer</option>
                <option value="crypto">Crypto Wallet (USDT / ETH)</option>
                <option value="easypaisa">Local Payment Gateway</option>
              </select>
              {errors.payoutMethod && (
                <span className="text-danger small">{errors.payoutMethod.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Account / Wallet Address</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. IBAN or 0x..."
                {...register("accountAddress")}
              />
              {errors.accountAddress && (
                <span className="text-danger small">{errors.accountAddress.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || (!loadingBalance && availableBalance === 0)}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Processing Request..." : "Request Withdrawal"}
            </button>
          </form>

          {/* Server Response Feedbacks */}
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

export default PayoutWithdrawalRequest;
