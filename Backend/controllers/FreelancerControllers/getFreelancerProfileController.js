import Freelancer from "../../models/freelancer.js";

export async function getFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;

        // Sirf apni profile dekh sakte ho (Bistro jaisa) —
        // kisi aur Freelancer ki profile nahi dekh sakte.
        if (!req.user || req.user.id !== freelancerId) {
            return res.status(403).json({ message: "Access forbidden. You can only access your own profile." });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        const { password, ...safeFreelancer } = freelancer.toObject();

        res.status(200).json({
            message: "Freelancer profile fetched successfully",
            freelancer: safeFreelancer
        });
    } catch (error) {
        console.error("Get freelancer profile error:", error);
        res.status(500).json({ message: "Server error" });
    }
}
