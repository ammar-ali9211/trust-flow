import Admin from "../../models/admin.js";

export async function updateDispute(req, res) {
    try {
        const { disputeId } = req.params;
        const { status, resolutionNotes } = req.body;

        const admin = await Admin.findOne();
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        const dispute = admin.disputes.id(disputeId);
        if (!dispute) return res.status(404).json({ message: "Dispute not found" });

        dispute.status = status || dispute.status;
        dispute.resolutionNotes = resolutionNotes || dispute.resolutionNotes;
        await admin.save();

        res.status(200).json({
            message: "Dispute updated successfully",
            dispute
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}