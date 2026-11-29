import Freelancer from "../../models/freelancer.js";

export async function submitWork(req, res) {
    try {
        const { freelancerId, contractId, projectTitle, deliverableLink, notes } = req.body;

        if (!freelancerId || !projectTitle) {
            return res.status(400).json({ message: "Freelancer ID and project title are required" });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Kaam ko usi contract se link karein aur contract ka status
        // "Under Review" karein, taake Client ko pata chale ke kaam
        // review ke liye tayyar hai. Pehle submission sirf alag list
        // mein save hoti thi, contract se link hi nahi hoti thi.
        if (contractId) {
            const contract = freelancer.contracts.id(contractId);
            if (!contract) {
                return res.status(404).json({ message: "Contract not found" });
            }
            contract.status = "Under Review";
        }

        freelancer.submissions.push({
            contractId: contractId || "",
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
