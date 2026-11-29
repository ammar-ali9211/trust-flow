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

        if (contractTitle) contract.contractTitle = contractTitle;
        if (terms) contract.terms = terms;
        if (status) contract.status = status;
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
