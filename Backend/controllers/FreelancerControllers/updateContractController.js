import Freelancer from "../../models/freelancer.js";

export async function updateContract(req, res) {
    try {
        const { contractId } = req.params;
        const { contractTitle, status, terms, revisionNotes } = req.body;

        // Freelancer ko dhoondhein jiske paas yeh contract ho
        const freelancer = await Freelancer.findOne({ "contracts._id": contractId });
        if (!freelancer) {
            return res.status(404).json({ message: "Contract or Freelancer not found" });
        }

        // Subdocument (contract) ko find karke update karein
        const contract = freelancer.contracts.id(contractId);
        if (!contract) {
            return res.status(404).json({ message: "Contract not found" });
        }

        // Fiverr jaisa rule: status sirf order flow se badalta hai
        // (Accept / Escrow / Submit / Approve / Reject). Freelancer
        // khud status nahi badal sakta — pehle yahan se Rejected
        // contract ko bhi "completed" kiya ja sakta tha, jo flow
        // ko tor deta tha. Is liye status yahan se change nahi hota.
        if (status !== undefined && status !== null && status !== "") {
            return res.status(400).json({ message: "Contract status cannot be changed from here" });
        }

        // Title/terms sirf Pending contract par badle ja sakte hain —
        // Client ke Accept karne ke baad order lock ho jata hai.
        if (contract.status !== "Pending") {
            return res.status(400).json({ message: "Only a pending contract can be edited" });
        }

        if (contractTitle) contract.contractTitle = contractTitle;
        if (terms) contract.terms = terms;
        if (revisionNotes !== undefined) contract.revisionNotes = revisionNotes;

        await freelancer.save();

        res.status(200).json({
            message: "Contract updated successfully",
            contract
        });

    } catch (error) {
        console.error("Update contract error:", error);
        res.status(500).json({
            message: "Server error while updating contract"
        });
    }
}
