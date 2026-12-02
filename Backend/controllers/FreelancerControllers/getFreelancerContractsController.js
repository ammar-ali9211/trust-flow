import mongoose from "mongoose";
import Freelancer from "../../models/freelancer.js";
import Client from "../../models/client.js";

export async function getFreelancerContracts(req, res) {
    try {
        const { freelancerId } = req.params;

        // Sirf apne contracts dekh sakte ho (Bistro jaisa) —
        // kisi aur Freelancer ke contracts nahi dekh sakte.
        if (!req.user || req.user.id !== freelancerId) {
            return res.status(403).json({ message: "Access forbidden. You can only access your own contracts." });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Client ka naam/email bhi bhejo, taake dashboard par poori
        // Client ID dikhane ki zaroorat na pade.
        // NOTE: Purane contracts mein clientId ki jagah client ki email
        // bhi save ho sakti hai. Email ko _id wali query mein daalne se
        // Mongoose CastError deta hai aur poora dashboard "Server error"
        // dikhata hai — is liye IDs aur emails ko alag alag query karo.
        const contracts = freelancer.contracts || [];
        const storedValues = [...new Set(contracts.map((c) => String(c.clientId || "")).filter(Boolean))];
        const clientIds = storedValues.filter((v) => mongoose.Types.ObjectId.isValid(v));
        const clientEmails = storedValues.filter((v) => v.includes("@"));
        const clients = (clientIds.length > 0 || clientEmails.length > 0)
            ? await Client.find({
                $or: [
                    ...(clientIds.length > 0 ? [{ _id: { $in: clientIds } }] : []),
                    ...(clientEmails.length > 0 ? [{ email: { $in: [...clientEmails, ...clientEmails.map((e) => e.toLowerCase())] } }] : [])
                ]
            }).select("name email")
            : [];
        const byId = {};
        clients.forEach((c) => { byId[String(c._id)] = c; });
        const byEmail = {};
        clients.forEach((c) => { byEmail[String(c.email || "").toLowerCase()] = c; });

        const enriched = contracts.map((contract) => {
            const stored = String(contract.clientId || "");
            const client = byId[stored] || byEmail[stored.toLowerCase()] || null;
            return {
                ...contract.toObject(),
                clientName: client ? client.name : "",
                clientEmail: client ? client.email : ""
            };
        });

        res.status(200).json({
            message: "Freelancer contracts fetched successfully",
            contracts: enriched
        });
    } catch (error) {
        console.error("Get freelancer contracts error:", error);
        res.status(500).json({ message: "Server error" });
    }
}
