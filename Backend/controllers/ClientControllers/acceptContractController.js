import Freelancer from "../../models/freelancer.js";

export async function acceptContract(req, res) {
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

        if (contract.status !== "Pending") {
            return res.status(400).json({ message: "Only a pending contract can be accepted" });
        }

        contract.status = "Accepted";
        await freelancer.save();

        res.status(200).json({
            message: "Contract accepted successfully",
            contract
        });
    } catch (error) {
        console.error("Accept contract error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
