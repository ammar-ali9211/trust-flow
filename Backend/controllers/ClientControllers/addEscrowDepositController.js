import Client from "../../models/client.js";

export async function addEscrowDeposit(req, res) {
    try {
        const { clientEmail, contractId, amount } = req.body;

        let client = await Client.findOne({ email: clientEmail });
        if (!client) {
            client = await Client.findOne(); // Fallback agar specific email na mile
        }
        if (!client) return res.status(404).json({ message: "Client not found" });

        client.escrowDeposits.push({ contractId, amount, clientEmail });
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