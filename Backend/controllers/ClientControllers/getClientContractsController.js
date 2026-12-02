import Freelancer from "../../models/freelancer.js";
import Client from "../../models/client.js";

export async function getClientContracts(req, res) {
    try {
        const { clientId } = req.params;

        // Sirf apne contracts dekh sakte ho (Bistro jaisa) —
        // kisi aur Client ke contracts nahi dekh sakte.
        if (!req.user || req.user.id !== clientId) {
            return res.status(403).json({ message: "Access forbidden. You can only access your own contracts." });
        }

        // Client ki email bhi le lein, taake pehle se bane hue contracts
        // jin mein email save ho gayi thi, wo bhi dikh jayein.
        let clientEmail = "";
        try {
            const client = await Client.findById(clientId);
            if (client) clientEmail = String(client.email || "").toLowerCase();
        } catch (error) {
            clientEmail = "";
        }

        const freelancers = await Freelancer.find({ "contracts.clientId": { $exists: true } });

        const contracts = [];
        freelancers.forEach((freelancer) => {
            freelancer.contracts.forEach((contract) => {
                const stored = String(contract.clientId || "");
                if (stored === String(clientId) || (clientEmail && stored.toLowerCase() === clientEmail)) {
                    // Is contract ki latest work submission — taake Client
                    // kaam ka deliverable link dekh kar approve ya
                    // revision kare, andha approve na kare.
                    const related = (freelancer.submissions || []).filter(
                        (s) => String(s.contractId || "") === String(contract._id)
                    );
                    const latest = related.length > 0 ? related[related.length - 1] : null;
                    contracts.push({
                        _id: contract._id,
                        freelancerId: freelancer._id,
                        freelancerName: freelancer.name,
                        clientId: contract.clientId,
                        contractTitle: contract.contractTitle,
                        terms: contract.terms,
                        amount: contract.amount,
                        status: contract.status,
                        revisionNotes: contract.revisionNotes || "",
                        latestSubmission: latest ? {
                            projectTitle: latest.projectTitle || "",
                            deliverableLink: latest.deliverableLink || "",
                            notes: latest.notes || ""
                        } : null
                    });
                }
            });
        });

        res.status(200).json({
            message: "Client contracts fetched successfully",
            contracts
        });
    } catch (error) {
        console.error("Get client contracts error:", error);
        res.status(500).json({ message: "Server error" });
    }
}
