import Client from "../../models/client.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/tokens.js";

export async function getClientLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const client = await Client.findOne({ email: email.trim().toLowerCase() });

        // bcrypt seedha controller mein (Bistro ke adminLogin jaisa).
        // Purana plain-text password ho to plain match karke hash upgrade kar do.
        let passwordOk = false;
        if (client) {
            const storedPassword = client.password;
            const storedIsHash = storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$") || storedPassword.startsWith("$2y$");
            if (storedIsHash) {
                passwordOk = await bcrypt.compare(password, storedPassword);
            } else if (password === storedPassword) {
                passwordOk = true;
                client.password = await bcrypt.hash(password, 10);
                await client.save();
            }
        }

        if (!client || !passwordOk) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const { password: _password, ...safeClient } = client.toObject();

        res.status(200).json({
            message: "Client login successful",
            token: generateToken(client._id, "client", client.email),
            user: { ...safeClient, role: "client" },
            client: safeClient
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
