import Client from "../../models/client.js";
import Freelancer from "../../models/freelancer.js";

export async function addEscrowDeposit(req, res) {
    try {
        const { clientEmail, contractId, amount } = req.body;

        if (!contractId || amount === undefined || amount === null) {
            return res.status(400).json({ message: "Contract ID and amount are required" });
        }

        if (!clientEmail) {
            return res.status(400).json({ message: "Client email is required" });
        }

        const normalizedEmail = clientEmail.trim().toLowerCase();

        const client = await Client.findOne({ email: normalizedEmail });
        if (!client) return res.status(404).json({ message: "Client not found" });

        // Escrow sirf Accepted contract par ho sakta hai, aur deposit ke
        // baad contract "Funded" ho jata hai, taake Freelancer ko pata
        // chale ke payment lock ho gayi hai aur kaam shuru kar sakta hai.
        const freelancer = await Freelancer.findOne({ "contracts._id": contractId });
        if (!freelancer) return res.status(404).json({ message: "Contract not found" });
        const contract = freelancer.contracts.id(contractId);
        if (!contract) return res.status(404).json({ message: "Contract not found" });
        if (contract.status === "Pending" || contract.status === "Rejected") {
            return res.status(400).json({ message: "Please accept the contract before depositing escrow" });
        }

        client.escrowDeposits.push({ contractId, amount, clientEmail: normalizedEmail });
        await client.save();

        if (contract.status === "Accepted") {
            contract.status = "Funded";
            await freelancer.save();
        }

        res.status(200).json({
            message: "Escrow deposit added successfully",
            escrowDeposits: client.escrowDeposits
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
