import Client from "../../models/client.js";

export async function deleteClientProfile(req, res) {
    try {
        const { clientId } = req.params;

        // Sirf apna account delete kar sakte ho (Bistro jaisa) —
        // kisi aur Client ka account nahi delete kar sakte.
        if (!req.user || req.user.id !== clientId) {
            return res.status(403).json({ message: "Access forbidden. You can only delete your own account." });
        }

        const deletedClient = await Client.findByIdAndDelete(clientId);

        if (!deletedClient) {
            return res.status(404).json({
                message: "Client not found"
            });
        }

        res.status(200).json({
            message: "Client profile deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}