import Freelancer from "../../models/freelancer.js";
import bcrypt from "bcrypt";
import { generateToken, hashPassword, isHashed } from "../../utils/tokens.js";

export async function getFreelancerLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const freelancer = await Freelancer.findOne({ email: email.trim().toLowerCase() });

        // bcrypt seedha controller mein (Bistro ke adminLogin jaisa).
        // Purana plain-text password ho to plain match karke hash upgrade kar do.
        let passwordOk = false;
        if (freelancer) {
            if (isHashed(freelancer.password)) {
                passwordOk = await bcrypt.compare(password, freelancer.password);
            } else if (password === freelancer.password) {
                passwordOk = true;
                freelancer.password = await hashPassword(password);
                await freelancer.save();
            }
        }

        if (!freelancer || !passwordOk) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const { password: _password, ...safeFreelancer } = freelancer.toObject();

        res.status(200).json({
            message: "Freelancer login successful",
            token: generateToken(freelancer._id, "freelancer", freelancer.email),
            user: { ...safeFreelancer, role: "freelancer" },
            freelancer: safeFreelancer
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
