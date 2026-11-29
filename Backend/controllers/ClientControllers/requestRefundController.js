import Admin from "../../models/admin.js";
import Freelancer from "../../models/freelancer.js";

// Fiverr jaisa rule: dispute/refund sirf us contract par ho sakta hai
// jis par escrow paisa atka hua ho (Accepted / Funded / Under Review /
// Revision Requested). Pending contract par abhi paisa hi nahi gaya,
// Rejected par order khatam ho chuka hai, Approved par payment
// release ho chuki hai — in par refund nahi banta.
const DISPUTABLE_STATUSES = ["Accepted", "Funded", "Active", "Under Review", "Revision Requested"];

export async function requestRefund(req, res) {
    try {
        const { contractId, clientEmail, reason } = req.body;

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

        if (!DISPUTABLE_STATUSES.includes(contract.status)) {
            return res.status(400).json({ message: "Refund cannot be requested for a contract with status: " + contract.status });
        }

        const admin = await Admin.findOne();
        if (!admin) {
            return res.status(404).json({ message: "Admin not set up" });
        }

        const alreadyOpen = (admin.disputes || []).some(
            (d) => String(d.contractId) === String(contractId) && d.status === "Pending"
        );
        if (alreadyOpen) {
            return res.status(400).json({ message: "A dispute is already open for this contract" });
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
