import Client from "../../models/client.js";
import { signToken, hashPassword } from "../../utils/tokens.js";

export async function addClient(req, res) {
    try {
        console.log("Request Body:", req.body); // Terminal mein check karne ke liye ke kya data aa raha hai

        // Support both 'name' and 'companyName' or any variation
        const clientName = req.body.name || req.body.companyName || req.body.clientName;
        const { industry, email, password } = req.body;

        if (!clientName) {
            return res.status(400).json({ message: "Client name is required" });
        }

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();

        let client = await Client.findOne({ email: normalizedEmail });
        if (client) {
            return res.status(400).json({ message: "Client already exists" });
        }

        client = new Client({
            name: clientName,
            industry,
            email: normalizedEmail,
            password: await hashPassword(password)
        });

        await client.save();

        const { password: _password, ...safeClient } = client.toObject();

        res.status(201).json({
            message: "Client registered successfully",
            token: signToken({ ...safeClient, role: "client" }),
            client: safeClient
        });
    } catch (error) {
        console.error("Add client error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}