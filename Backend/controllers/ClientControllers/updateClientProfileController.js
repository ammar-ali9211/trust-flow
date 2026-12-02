import Client from "../../models/client.js";
import { hashPassword } from "../../utils/tokens.js";

export async function updateClientProfile(req, res) {
    try {
        const { clientId } = req.params;
        const { name, industry, password } = req.body;

        // Sirf apni profile update kar sakte ho (Bistro jaisa) —
        // kisi aur Client ki profile ya password nahi badal sakte.
        if (!req.user || req.user.id !== clientId) {
            return res.status(403).json({ message: "Access forbidden. You can only update your own profile." });
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (industry) updateData.industry = industry;
        if (password) updateData.password = await hashPassword(password);

        const updatedClient = await Client.findByIdAndUpdate(
            clientId,
            updateData,
            { returnDocument: 'after', runValidators: true }
        );

        if (!updatedClient) {
            return res.status(404).json({ message: "Client not found" });
        }

        const { password: _password, ...safeClient } = updatedClient.toObject();

        res.status(200).json({
            message: "Client profile updated successfully",
            client: safeClient
        });

    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}