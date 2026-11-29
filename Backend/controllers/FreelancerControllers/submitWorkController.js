import Freelancer from "../../models/freelancer.js";

// Fiverr jaisa guard: kaam sirf us contract par submit ho sakta hai
// jis par kaam chal raha hai (Accepted / Funded / Revision Requested).
// Rejected ya Pending contract par kaam submit nahi ho sakta, aur
// Approved contract par dobara submit nahi ho sakta.
const SUBMITTABLE_STATUSES = ["Accepted", "Funded", "Active", "Revision Requested"];

export async function submitWork(req, res) {
    try {
        const { freelancerId, contractId, projectTitle, deliverableLink, notes } = req.body;

        if (!freelancerId || !projectTitle) {
            return res.status(400).json({ message: "Freelancer ID and project title are required" });
        }

        if (!contractId) {
            return res.status(400).json({ message: "Contract is required to submit work" });
        }

        const freelancer = await Freelancer.findById(freelancerId);
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        const contract = freelancer.contracts.id(contractId);
        if (!contract) {
            return res.status(404).json({ message: "Contract not found" });
        }

        if (!SUBMITTABLE_STATUSES.includes(contract.status)) {
            return res.status(400).json({ message: "Work cannot be submitted for a contract with status: " + contract.status });
        }

        // Kaam ko usi contract se link karein aur contract ka status
        // "Under Review" karein, taake Client ko pata chale ke kaam
        // review ke liye tayyar hai.
        contract.status = "Under Review";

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
