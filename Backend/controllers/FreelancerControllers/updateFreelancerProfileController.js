import Freelancer from "../../models/freelancer.js";

export async function updateFreelancerProfile(req, res) {
    try {
        const { freelancerId } = req.params;
        const { name, password, skills } = req.body;

        // Update object banayein taake sirf wahi fields update hon jo request mein aayi hain
        const updateData = {};
        if (name) updateData.name = name;
        if (password) updateData.password = password; // Agar password hashing use kar rahe hain toh yahan bcrypt laga sakte hain
        if (skills) updateData.skills = skills; // Skills array ko update karega

        const updatedFreelancer = await Freelancer.findByIdAndUpdate(
            freelancerId,
            updateData,
            { returnDocument: 'after', runValidators: true }
        );

        // Agar database mein yeh ID mojood nahi hai
        if (!updatedFreelancer) {
            return res.status(404).json({ message: "Freelancer ID database mein nahi mili!" });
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