import Freelancer from "../../models/freelancer.js";

export async function deleteFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;

        const deletedFreelancer = await Freelancer.findByIdAndDelete(freelancerId);

        if (!deletedFreelancer) {
            return res.status(404).json({
                message: "Freelancer not found"
            });
        }

        res.status(200).json({
            message: "Freelancer profile deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}