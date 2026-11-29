import Freelancer from "../../models/freelancer.js";
import Client from "../../models/client.js";

export async function addContract(req, res) {
    try {
        const { freelancerId, email, clientId, contractTitle, terms, amount } = req.body;

        if (!contractTitle || amount === undefined || amount === null) {
            return res.status(400).json({ message: "Contract title and amount are required" });
        }

        if (!clientId) {
            return res.status(400).json({ message: "Client ID or email is required" });
        }

        // Freelancer ko ID ya Email se find karein
        let freelancer = await Freelancer.findOne(freelancerId ? { _id: freelancerId } : { email: email ? email.trim().toLowerCase() : email });

        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Client ID ko resolve karein: agar email likhi hai to us se Client
        // ki asal MongoDB _id dhoondein, warna ID se Client check karein.
        // Pehle email waisa hi save ho jata tha, is liye contract Client
        // ko kabhi dikhta hi nahi tha.
        let resolvedClientId = String(clientId).trim();
        if (resolvedClientId.includes("@")) {
            const client = await Client.findOne({ email: resolvedClientId.toLowerCase() });
            if (!client) {
                return res.status(404).json({ message: "Client not found with this email" });
            }
            resolvedClientId = String(client._id);
        } else {
            const client = await Client.findById(resolvedClientId);
            if (!client) {
                return res.status(404).json({ message: "Client not found with this ID" });
            }
        }

        // Agar contracts array define nahi hai, toh usay initialize kar dein
        if (!freelancer.contracts) {
            freelancer.contracts = [];
        }

        // Naya contract push karein — pehle "Pending" hota hai, Client
        // Accept karega tab hi "Accepted" hoga. Pehle seedha "Active"
        // set ho jata tha, is liye Client ke paas Accept ka option hi nahi tha.
        freelancer.contracts.push({
            clientId: resolvedClientId,
            contractTitle,
            terms,
            amount,
            status: "Pending"
        });

        await freelancer.save();

        const { password, ...safeFreelancer } = freelancer.toObject();

        res.status(201).json({
            message: "Contract added successfully!",
            freelancer: safeFreelancer
        });

    } catch (error) {
        console.error("Add contract error:", error);
        res.status(500).json({ message: "Server error while adding contract", error: error.message });
    }
}
