import Client from "../../models/client.js";

export async function addClient(req, res) {
    try {
        console.log("Request Body:", req.body); // Terminal mein check karne ke liye ke kya data aa raha hai

        // Support both 'name' and 'companyName' or any variation
        const clientName = req.body.name || req.body.companyName || req.body.clientName;
        const { industry, email, password } = req.body;

        if (!clientName) {
            return res.status(400).json({ message: "Client name is required" });
        }

        let client = await Client.findOne({ email });
        if (client) {
            return res.status(400).json({ message: "Client already exists" });
        }

        client = new Client({ 
            name: clientName, 
            industry, 
            email, 
            password 
        });
        
        await client.save();

        res.status(201).json({
            message: "Client registered successfully",
            client
        });
    } catch (error) {
        console.error("Add client error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}