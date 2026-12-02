import { verifyToken as verifyJwt } from "../utils/tokens.js";

// Authentication middleware (Bistro ke verifyToken jaisa).
// Har request par JWT check karta hai.
// Header: Authorization: Bearer <token>
// Token na ho -> 401 "Access denied. No token provided."
// Token galat ho ya expire ho gaya ho -> 401 "Invalid or expired token"
export function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = verifyJwt(token);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

// Authorization middleware (Bistro ke authorizeRole jaisa).
// Sirf bataye hue roles hi aage ja sakte hain, jaise
// authorizeRole("admin") ya authorizeRole("client", "freelancer").
// Role match na kare -> 403 "Access forbidden."
export function authorizeRole(...allowedRoles) {
    return function (req, res, next) {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden. You do not have permission."
            });
        }

        next();
    };
}
