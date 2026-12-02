import Admin from "../../models/admin.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/tokens.js";

export async function adminLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const admin = await Admin.findOne({ email: email.trim().toLowerCase() });

        // bcrypt seedha controller mein (Bistro ke adminLogin jaisa).
        // Purana plain-text password ho to plain match karke hash upgrade kar do.
        let passwordOk = false;
        if (admin) {
            const storedPassword = admin.password;
            const storedIsHash = storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$") || storedPassword.startsWith("$2y$");
            if (storedIsHash) {
                passwordOk = await bcrypt.compare(password, storedPassword);
            } else if (password === storedPassword) {
                passwordOk = true;
                admin.password = await bcrypt.hash(password, 10);
                await admin.save();
            }
        }

        if (!admin || !passwordOk) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const { password: _password, ...safeAdmin } = admin.toObject();

        res.status(200).json({
            message: "Admin login successful",
            token: generateToken(admin._id, "admin", admin.email),
            user: { ...safeAdmin, role: "admin" },
            admin: safeAdmin
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
