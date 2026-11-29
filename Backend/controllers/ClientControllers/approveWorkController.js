import Freelancer from "../../models/freelancer.js";

export async function approveWork(req, res) {
    try {
        const { contractId } = req.body;

        if (!contractId) {
            return res.status(400).json({ message: "Contract ID is required" });
        }

        const freelancer = await Freelancer.findOne({ "contracts._id": contractId });
        if (!freelancer) {
            return res.status(404).json({ message: "Contract not found" });
        }

        const contract = freelancer.contracts.id(contractId);
        if (!contract) {
            return res.status(404).json({ message: "Contract not found" });
        }

        contract.status = "Approved";
        await freelancer.save();

        res.status(200).json({
            message: "Work approved successfully",
            contract
        });
    } catch (error) {
        console.error("Approve work error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
