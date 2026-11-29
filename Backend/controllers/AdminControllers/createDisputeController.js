import Admin from "../../models/admin.js";

export async function createDispute(req, res) {
    try {
        const { contractId, resolutionNotes } = req.body;

        if (!contractId) {
            return res.status(400).json({ message: "Contract ID is required" });
        }

        const admin = await Admin.findOne();
        if (!admin) {
            return res.status(404).json({ message: "Admin not set up" });
        }

        admin.disputes.push({
            contractId,
            status: "Pending",
            resolutionNotes
        });
        await admin.save();

        res.status(201).json({
            message: "Dispute created successfully",
            dispute: admin.disputes[admin.disputes.length - 1]
        });
    } catch (error) {
        console.error("Create dispute error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
