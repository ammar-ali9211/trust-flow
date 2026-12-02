import Freelancer from "../../models/freelancer.js";
import { signToken, hashPassword, checkPassword, isHashed } from "../../utils/tokens.js";

export async function getFreelancerLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const freelancer = await Freelancer.findOne({ email: email.trim().toLowerCase() });

        if (!freelancer || !(await checkPassword(password, freelancer.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Purana plain-text password tha to usi waqt hash karke save kar do.
        if (!isHashed(freelancer.password)) {
            freelancer.password = await hashPassword(password);
            await freelancer.save();
        }

        const { password: _password, ...safeFreelancer } = freelancer.toObject();

        res.status(200).json({
            message: "Freelancer login successful",
            token: signToken({ ...safeFreelancer, role: "freelancer" }),
            freelancer: safeFreelancer
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
