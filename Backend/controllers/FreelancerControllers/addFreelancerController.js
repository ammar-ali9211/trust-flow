import Freelancer from "../../models/freelancer.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/tokens.js";

export async function addFreelancer(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();

        let freelancer = await Freelancer.findOne({ email: normalizedEmail });
        if (freelancer) {
            return res.status(400).json({ message: "Freelancer already exists" });
        }

        freelancer = new Freelancer({ name, email: normalizedEmail, password: await bcrypt.hash(password, 12) });
        await freelancer.save();

        const { password: _password, ...safeFreelancer } = freelancer.toObject();

        res.status(201).json({
            message: "Freelancer registered successfully",
            token: generateToken(freelancer._id, "freelancer", freelancer.email),
            freelancer: safeFreelancer
        });
    } catch (error) {
        console.error("Add freelancer error:", error);
        res.status(500).json({ message: "Server error while registering freelancer" });
    }
}