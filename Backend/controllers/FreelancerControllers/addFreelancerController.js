import Freelancer from "../../models/freelancer.js";

export async function addFreelancer(req, res) {
    try {
        const { name, email, password } = req.body;

        let freelancer = await Freelancer.findOne({ email });
        if (freelancer) {
            return res.status(400).json({ message: "Freelancer already exists" });
        }

        freelancer = new Freelancer({ name, email, password });
        await freelancer.save();

        res.status(201).json({
            message: "Freelancer registered successfully",
            freelancer
        });
    } catch (error) {
        console.error("Add freelancer error:", error);
        res.status(500).json({ message: "Server error while registering freelancer" });
    }
}