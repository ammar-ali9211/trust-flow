import Client from "../../models/client.js";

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

        client.escrowDeposits.push({ contractId, amount, clientEmail: normalizedEmail });
        await client.save();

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
