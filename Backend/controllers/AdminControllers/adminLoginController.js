import Admin from "../../models/admin.js";
import { signToken, hashPassword, checkPassword, isHashed } from "../../utils/tokens.js";

export async function adminLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const admin = await Admin.findOne({ email: email.trim().toLowerCase() });

        if (!admin || !(await checkPassword(password, admin.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Purana plain-text password tha to usi waqt hash karke save kar do.
        if (!isHashed(admin.password)) {
            admin.password = await hashPassword(password);
            await admin.save();
        }

        const { password: _password, ...safeAdmin } = admin.toObject();

        res.status(200).json({
            message: "Admin login successful",
            token: signToken({ ...safeAdmin, role: "admin" }),
            admin: safeAdmin
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
