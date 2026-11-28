import React from 'react';
import './ClientStyle.css';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const escrowDepositSchema = z.object({
  contractId: z.string().min(1, "Contract / Project ID is required"),
  amount: z.coerce.number().min(1, "Deposit amount must be greater than 0"),
  paymentMethod: z.enum(["card", "crypto", "bank"], { message: "Please select a valid payment method" }),
  details: z.string().min(1, "Card or wallet details are required"),
});

const EscrowDeposit = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(escrowDepositSchema),
  });

  const handleEscrowSubmit = (data) => {
    console.log("Escrow Deposit Data:", data);
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <div className="col-12 col-md-10 col-lg-6">
        <div className="card shadow border-0 p-4 rounded-3">
          
          {/* Header */}
          <div className="text-center mb-4">
            <span className="badge text-dark mb-2 px-3 py-2 rounded-pill fw-bold bg-brand-yellow">
              Client Portal
            </span>
            <h3 className="fw-bold text-dark">Escrow Deposit</h3>
          </div>

          {/* Success / Error Message Banner */}
          {serverMessage.text && (
            <div className={`alert ${serverMessage.success ? 'alert-success' : 'alert-danger'} py-2 small text-center`}>
              {serverMessage.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(handleEscrowSubmit)}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Contract / Project ID</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. CTR-1029" 
                {...register("contractId")}
              />
              {errors.contractId && (
                <span className="text-danger small">{errors.contractId.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Deposit Amount ($)</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="500" 
                {...register("amount")}
              />
              {errors.amount && (
                <span className="text-danger small">{errors.amount.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Payment Method</label>
              <select className="form-select" {...register("paymentMethod")}>
                <option value="">Select Payment Method</option>
                <option value="card">Credit / Debit Card</option>
                <option value="crypto">Crypto Wallet (USDT / ETH)</option>
                <option value="bank">Bank Wire Transfer</option>
              </select>
              {errors.paymentMethod && (
                <span className="text-danger small">{errors.paymentMethod.message}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Card / Wallet Details</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Card Number or Wallet Address" 
                {...register("details")}
              />
              {errors.details && (
                <span className="text-danger small">{errors.details.message}</span>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-trustflow w-100 py-2 fw-bold mt-2 rounded-3 bg-brand-yellow text-dark border-0 shadow-sm"
            >
              {isSubmitting ? "Processing Deposit..." : "Deposit to Escrow"}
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

export default EscrowDeposit;