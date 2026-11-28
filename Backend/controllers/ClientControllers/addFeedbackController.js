import Admin from "../../models/admin.js";

export async function addFeedback(req, res) {
    try {
        console.log("Ticket Request Body:", req.body); // Terminal mein check karein ke kya data aa raha hai

        const { userRole, issueCategory } = req.body;
        // Dono possibilities handle kar rahe hain (subject/title aur description/details)
        const subject = req.body.subject || req.body.title;
        const description = req.body.description || req.body.details;

        if (!subject || !description) {
            return res.status(400).json({ message: "Subject and description are required" });
        }

        let admin = await Admin.findOne();
        if (!admin) {
            admin = new Admin({
                email: "admin@trustflow.com",
                password: "defaultpassword",
                feedbacks: []
            });
        }

        admin.feedbacks.push({
            userRole: userRole || "Client",
            issueCategory: issueCategory || "General",
            subject,
            description
        });

        await admin.save();

        res.status(201).json({
            message: "Support ticket submitted successfully!",
            feedback: { userRole, issueCategory, subject, description }
        });

    } catch (error) {
        console.error("Support ticket submission error:", error);
        res.status(500).json({
            message: "Server error while submitting support ticket",
            error: error.message
        });
    }
}