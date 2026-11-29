import Freelancer from "../../models/freelancer.js";

export async function addContract(req, res) {
    try {
        const { freelancerId, email, clientId, contractTitle, terms, amount } = req.body;

        if (!contractTitle || amount === undefined || amount === null) {
            return res.status(400).json({ message: "Contract title and amount are required" });
        }

        // Freelancer ko ID ya Email se find karein
        let freelancer = await Freelancer.findOne(freelancerId ? { _id: freelancerId } : { email: email ? email.trim().toLowerCase() : email });
        
        if (!freelancer) {
            return res.status(404).json({ message: "Freelancer not found" });
        }

        // Agar contracts array define nahi hai, toh usay initialize kar dein
        if (!freelancer.contracts) {
            freelancer.contracts = [];
        }

        // Naya contract push karein
        freelancer.contracts.push({
            clientId,
            contractTitle,
            terms,
            amount,
            status: "Active"
        });

        await freelancer.save();

        const { password, ...safeFreelancer } = freelancer.toObject();

        res.status(201).json({
            message: "Contract added successfully!",
            freelancer: safeFreelancer
        });

    } catch (error) {
        console.error("Add contract error:", error);
        res.status(500).json({ message: "Server error while adding contract", error: error.message });
    }
}