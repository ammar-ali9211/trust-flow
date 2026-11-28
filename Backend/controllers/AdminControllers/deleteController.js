import Client from "../../models/client.js";
import Freelancer from "../../models/freelancer.js";

export async function deleteUser(req, res) {
  try {
    const { id, role } = req.params; // role: 'client' or 'freelancer'

    let deletedUser;

    if (role === "client") {
      deletedUser = await Client.findByIdAndDelete(id);
    } else if (role === "freelancer") {
      deletedUser = await Freelancer.findByIdAndDelete(id);
    } else {
      return res.status(400).json({
        message: "Invalid role specified",
      });
    }

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: `${role} deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
}
