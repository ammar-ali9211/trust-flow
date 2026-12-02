import Client from "../../models/client.js";
import bcrypt from "bcrypt";

export async function updateClientProfile(req, res) {
    try {
        const { clientId } = req.params;
        const { name, industry, password, currentPassword } = req.body;

        // Sirf apni profile update kar sakte ho (Bistro jaisa) —
        // kisi aur Client ki profile ya password nahi badal sakte.
        if (!req.user || req.user.id !== clientId) {
            return res.status(403).json({ message: "Access forbidden. You can only update your own profile." });
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (industry) updateData.industry = industry;

        // Naya password tabhi badle jab current password sahi ho (Bistro jaisa)
        if (password) {
            if (!currentPassword) {
                return res.status(400).json({ message: "Current password is required to change your password." });
            }

            const client = await Client.findById(clientId);

            if (!client) {
                return res.status(404).json({ message: "Client not found" });
            }

            const storedPassword = client.password;
            const storedIsHash = storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$") || storedPassword.startsWith("$2y$");
            const isPasswordCorrect = storedIsHash
                ? await bcrypt.compare(currentPassword, storedPassword)
                : currentPassword === storedPassword;

            if (!isPasswordCorrect) {
                return res.status(400).json({ message: "Current password is incorrect." });
            }

            updateData.password = await bcrypt.hash(password, 10);
        }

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
        res.status(500).json({ message: "Server error" });
    }
}