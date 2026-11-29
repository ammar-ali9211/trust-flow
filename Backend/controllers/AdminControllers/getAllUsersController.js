import Client from "../../models/client.js";
import Freelancer from "../../models/freelancer.js";

export async function getAllUsers(req, res) {
    try {
        const clients = await Client.find().select("-password");
        const freelancers = await Freelancer.find().select("-password");

        res.status(200).json({
            message: "All users fetched successfully",
            clients,
            freelancers
        });
    } catch (error) {
        console.error("Get all users error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
