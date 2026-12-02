import Client from "../../models/client.js";

export async function getClientProfile(req, res) {
    try {
        const { clientId } = req.params;

        // Sirf apni profile dekh sakte ho (Bistro jaisa) —
        // kisi aur Client ki profile nahi dekh sakte.
        if (!req.user || req.user.id !== clientId) {
            return res.status(403).json({ message: "Access forbidden. You can only access your own profile." });
        }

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
        res.status(500).json({ message: "Server error" });
    }
}
