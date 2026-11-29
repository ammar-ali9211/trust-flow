import Admin from "../../models/admin.js";

export async function getAllDisputes(req, res) {
    try {
        const admin = await Admin.findOne();
        const disputes = admin ? admin.disputes || [] : [];

        res.status(200).json({
            message: "Disputes fetched successfully",
            disputes
        });
    } catch (error) {
        console.error("Get all disputes error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
