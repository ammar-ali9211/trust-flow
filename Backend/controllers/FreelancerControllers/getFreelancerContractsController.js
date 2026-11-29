import Freelancer from "../../models/freelancer.js";

export async function getFreelancerContracts(req, res) {
    try {
        const { freelancerId } = req.params;

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        res.status(200).json({
            message: "Freelancer contracts fetched successfully",
            contracts: freelancer.contracts || []
        });
    } catch (error) {
        console.error("Get freelancer contracts error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
