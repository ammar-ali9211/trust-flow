import Admin from "../../models/admin.js";

export async function requestRefund(req, res) {
    try {
        const { contractId, clientEmail, reason } = req.body;

        if (!contractId) {
            return res.status(400).json({ message: "Contract ID is required" });
        }

        const admin = await Admin.findOne();
        if (!admin) {
            return res.status(404).json({ message: "Admin not set up" });
        }

        const dispute = {
            contractId,
            status: "Pending",
            resolutionNotes: reason || "Refund requested"
        };

        admin.disputes.push(dispute);
        await admin.save();

        res.status(201).json({
            message: "Refund requested successfully",
            dispute: admin.disputes[admin.disputes.length - 1]
        });
    } catch (error) {
        console.error("Request refund error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
