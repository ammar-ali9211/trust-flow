import Freelancer from "../../models/freelancer.js";

export async function submitWork(req, res) {
    try {
        const { freelancerId, projectTitle, deliverableLink, notes } = req.body;

        if (!freelancerId || !projectTitle) {
            return res.status(400).json({ message: "Freelancer ID and project title are required" });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        freelancer.submissions.push({
            projectTitle,
            deliverableLink,
            notes,
            status: "Under Review"
        });
        await freelancer.save();

        res.status(201).json({
            message: "Work submitted successfully",
            submissions: freelancer.submissions
        });
    } catch (error) {
        console.error("Submit work error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
