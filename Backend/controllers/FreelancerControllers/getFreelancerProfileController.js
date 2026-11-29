import Freelancer from "../../models/freelancer.js";

export async function getFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;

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
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
