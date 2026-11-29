import Freelancer from "../../models/freelancer.js";

export async function requestRevision(req, res) {
    try {
        const { contractId, revisionNotes } = req.body;

        if (!contractId) {
            return res.status(400).json({ message: "Contract ID is required" });
        }

        const freelancer = await Freelancer.findOne({ "contracts._id": contractId });
        if (!freelancer) {
            return res.status(404).json({ message: "Contract not found" });
        }

        const contract = freelancer.contracts.id(contractId);
        if (!contract) {
            return res.status(404).json({ message: "Contract not found" });
        }

        // Revision sirf us kaam par mangi ja sakti hai jo review ke
        // liye submit hua ho. Pehle kisi bhi status par revision
        // lag jati thi.
        if (contract.status !== "Under Review") {
            return res.status(400).json({ message: "Revision can only be requested for work under review" });
        }

        contract.status = "Revision Requested";
        if (revisionNotes !== undefined) contract.revisionNotes = revisionNotes;
        await freelancer.save();

        res.status(200).json({
            message: "Revision requested successfully",
            contract
        });
    } catch (error) {
        console.error("Request revision error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
