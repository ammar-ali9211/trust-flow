import Freelancer from "../../models/freelancer.js";
import { hashPassword } from "../../utils/tokens.js";

export async function updateFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;
        const { name, password, skills } = req.body;

        // Sirf apni profile update kar sakte ho (Bistro jaisa) —
        // kisi aur Freelancer ki profile ya password nahi badal sakte.
        if (!req.user || req.user.id !== freelancerId) {
            return res.status(403).json({ message: "Access forbidden. You can only update your own profile." });
        }

        // Update object banayein taake sirf wahi fields update hon jo request mein aayi hain
        const updateData = {};
        if (name) updateData.name = name;
        if (password) updateData.password = await hashPassword(password);
        if (skills) updateData.skills = skills; // Skills array ko update karega

        const updatedFreelancer = await Freelancer.findByIdAndUpdate(
            freelancerId,
            updateData,
            { returnDocument: 'after', runValidators: true }
        );

        // Agar database mein yeh ID mojood nahi hai
        if (!updatedFreelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        const { password: _password, ...safeFreelancer } = updatedFreelancer.toObject();

        res.status(200).json({
            message: "Freelancer profile updated successfully",
            freelancer: safeFreelancer
        });

    } catch (error) {
        console.error("Update freelancer error:", error);
        res.status(500).json({ message: "Server error while updating profile", error: error.message });
    }
}