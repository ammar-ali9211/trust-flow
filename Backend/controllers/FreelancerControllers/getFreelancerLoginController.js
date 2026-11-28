import Freelancer from "../../models/freelancer.js";

export async function getFreelancerLogin(req, res) {
    try {
        const { email, password } = req.body;

        const freelancer = await Freelancer.findOne({
            email: email.trim().toLowerCase(),
            password: password
        });

        if (!freelancer) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Freelancer login successful",
            freelancer
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}