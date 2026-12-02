import Client from "../../models/client.js";
import { signToken, hashPassword, checkPassword, isHashed } from "../../utils/tokens.js";

export async function getClientLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const client = await Client.findOne({ email: email.trim().toLowerCase() });

        if (!client || !(await checkPassword(password, client.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Purana plain-text password tha to usi waqt hash karke save kar do.
        if (!isHashed(client.password)) {
            client.password = await hashPassword(password);
            await client.save();
        }

        const { password: _password, ...safeClient } = client.toObject();

        res.status(200).json({
            message: "Client login successful",
            token: signToken({ ...safeClient, role: "client" }),
            client: safeClient
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
