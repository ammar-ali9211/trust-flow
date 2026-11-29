import Client from "../../models/client.js";
import { hashPassword } from "../../utils/tokens.js";

export async function updateClientProfile(req, res) {
    try {
        const { clientId } = req.params;
        const { name, industry, password } = req.body;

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