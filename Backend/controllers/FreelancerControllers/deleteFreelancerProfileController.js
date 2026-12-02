import Freelancer from "../../models/freelancer.js";

export async function deleteFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;

        // Sirf apna account delete kar sakte ho (Bistro jaisa) —
        // kisi aur Freelancer ka account nahi delete kar sakte.
        if (!req.user || req.user.id !== freelancerId) {
            return res.status(403).json({ message: "Access forbidden. You can only delete your own account." });
        }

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