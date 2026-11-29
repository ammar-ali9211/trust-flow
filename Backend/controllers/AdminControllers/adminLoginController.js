import Admin from "../../models/admin.js";

export async function adminLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase(),
            password: password
        });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const { password: _password, ...safeAdmin } = admin.toObject();

        res.status(200).json({
            message: "Admin login successful",
            admin: safeAdmin
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}