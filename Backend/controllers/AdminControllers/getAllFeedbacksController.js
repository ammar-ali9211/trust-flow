import Admin from "../../models/admin.js";

export async function getAllFeedbacks(req, res) {
    try {
        const admin = await Admin.findOne();
        const feedbacks = admin ? admin.feedbacks || [] : [];

        res.status(200).json({
            message: "Feedbacks fetched successfully",
            feedbacks
        });
    } catch (error) {
        console.error("Get all feedbacks error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
