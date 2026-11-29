import Freelancer from "../../models/freelancer.js";

export async function requestWithdrawal(req, res) {
    try {
        const { freelancerId, amount, payoutMethod, accountAddress } = req.body;

        if (!freelancerId || amount === undefined || amount === null) {
            return res.status(400).json({ message: "Freelancer ID and amount are required" });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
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
