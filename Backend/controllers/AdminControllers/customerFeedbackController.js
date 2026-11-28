import Admin from "../../models/admin.js";

export async function customerFeedback(req, res) {
    try {
        const admin = await Admin.findOne();
        const feedbacks = admin ? admin.feedbacks : [];

        res.status(200).json({
            message: "Feedbacks fetched successfully",
            feedbacks
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}