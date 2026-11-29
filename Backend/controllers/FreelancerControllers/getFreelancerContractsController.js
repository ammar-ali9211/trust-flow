import Freelancer from "../../models/freelancer.js";
import Client from "../../models/client.js";

export async function getFreelancerContracts(req, res) {
    try {
        const { freelancerId } = req.params;

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Client ka naam/email bhi bhejo, taake dashboard par poori
        // Client ID dikhane ki zaroorat na pade.
        const contracts = freelancer.contracts || [];
        const clientIds = [...new Set(contracts.map((c) => String(c.clientId || "")).filter(Boolean))];
        const clients = clientIds.length > 0
            ? await Client.find({ _id: { $in: clientIds } }).select("name email")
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
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
