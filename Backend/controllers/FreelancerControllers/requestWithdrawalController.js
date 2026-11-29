import Freelancer from "../../models/freelancer.js";

export async function requestWithdrawal(req, res) {
    try {
        const { freelancerId, amount, payoutMethod, accountAddress } = req.body;

        if (!freelancerId || amount === undefined || amount === null) {
            return res.status(400).json({ message: "Freelancer ID and amount are required" });
        }

        if (Number(amount) <= 0) {
            return res.status(400).json({ message: "Withdrawal amount must be greater than 0" });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Fiverr jaisa rule: payout sirf Approved (complete) contracts
        // ki raqam par milta hai. Pending / Rejected / Under Review
        // contracts ki raqam withdraw nahi ho sakti.
        const approvedTotal = (freelancer.contracts || [])
            .filter((c) => c.status === "Approved")
            .reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
        const alreadyWithdrawn = (freelancer.withdrawals || [])
            .reduce((sum, w) => sum + (Number(w.amount) || 0), 0);
        const availableBalance = Math.max(approvedTotal - alreadyWithdrawn, 0);

        if (Number(amount) > availableBalance) {
            return res.status(400).json({ message: "Withdrawal amount cannot exceed available balance ($" + availableBalance.toFixed(2) + "). Payout is only available for approved contracts." });
        }

        freelancer.withdrawals.push({
            amount,
            payoutMethod,
            accountAddress,
            status: "Requested"
        });
        await freelancer.save();

        res.status(201).json({
            message: "Withdrawal requested successfully",
            withdrawals: freelancer.withdrawals
        });
    } catch (error) {
        console.error("Request withdrawal error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
