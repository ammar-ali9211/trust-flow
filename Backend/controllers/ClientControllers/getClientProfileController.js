import Client from "../../models/client.js";

export async function getClientProfile(req, res) {
    try {
        const { clientId } = req.params;

        const client = await Client.findById(clientId);
        if (!client) {
            return res.status(404).json({ message: "Client not found" });
        }

        const { password, ...safeClient } = client.toObject();

        res.status(200).json({
            message: "Client profile fetched successfully",
            client: safeClient,
            escrowDeposits: safeClient.escrowDeposits || []
        });
    } catch (error) {
        console.error("Get client profile error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
