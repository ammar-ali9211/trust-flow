import { verifyToken } from "../utils/tokens.js";

// Authentication: har request par JWT check karta hai.
// Header: Authorization: Bearer <token>
// Token na ho, galat ho ya expire ho gaya ho -> 401
export function authenticate(req, res, next) {
    try {
        const header = req.headers.authorization || "";
        const token = header.startsWith("Bearer ") ? header.slice(7) : null;

        if (!token) {
            return res.status(401).json({ message: "Please sign in again" });
        }

        const decoded = verifyToken(token);
        req.user = { id: decoded.id, role: decoded.role, email: decoded.email };
        next();
    } catch (error) {
        return res.status(401).json({ message: "Please sign in again" });
    }
}

// Authorization: sirf bataye hue roles hi aage ja sakte hain.
// Bistro ke authorizeRole(...allowedRoles) jaisa — ek ya zyada
// roles de sakte ho, jaise authorizeRole("admin") ya
// authorizeRole("client", "freelancer"). Role match na kare -> 403
export function authorizeRole(...allowedRoles) {
    return function (req, res, next) {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    };
}
