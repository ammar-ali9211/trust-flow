import jwt from "jsonwebtoken";

// JWT secret .env se aata hai. utils/tokens.js mein bhi yahi
// fallback hai — yahan bhi wahi likha hai, warna sign aur verify
// ka secret alag ho jayega aur login toot jayega.
const JWT_SECRET = process.env.JWT_SECRET || "trustflow-dev-secret";

export function verifyToken(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

export function authorizeRole(...allowedRoles) {

    return (req, res, next) => {

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden. You do not have permission."
            });
        }

        next();
    };
}

// Authorize staff according to their position
export function authorizeStaffRole(...allowedRoles) {

    return (req, res, next) => {

        if (
            req.user.role !== "staff" ||
            !allowedRoles.includes(req.user.staffRole)
        ) {
            return res.status(403).json({
                message: "Access forbidden. You do not have permission."
            });
        }

        next();
    };
}
