import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// JWT secret .env se aata hai. Agar .env mein JWT_SECRET na ho to
// server phir bhi chal sake, is liye ek simple dev secret rakha hai.
// Real project mein .env mein apna lamba secret zaroor likho.
const JWT_SECRET = process.env.JWT_SECRET || "trustflow-dev-secret";

// Login/register ke baad token banata hai (Ahmed ke generateToken
// ka pattern: payload pehle banate hain, phir sign karte hain).
// Token mein sirf id, role aur email hoti hai — password kabhi nahi.
// Ahmed ke code mein expiry nahi hai, lekin Trust Flow mein token
// 1 din mein expire hota hai, is liye expiresIn rakha hai.
export const generateToken = (userId, role, email) => {

    const payload = { id: userId, role: role };

    if (email) {
        payload.email = email;
    }

    return jwt.sign(
        payload,
        JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// Naya password hash karke save karne ke liye.
export function hashPassword(password) {
    return bcrypt.hash(password, 10);
}

// Check karta hai ke password pehle se bcrypt hash hai ya plain-text.
export function isHashed(password) {
    return password.startsWith("$2a$") || password.startsWith("$2b$") || password.startsWith("$2y$");
}

// Password check karta hai.
// Purane users ke password plain-text mein save hain — un ke liye
// pehle plain match check karta hai, naye users ke liye bcrypt.
export async function checkPassword(password, storedPassword) {
    if (isHashed(storedPassword)) {
        return bcrypt.compare(password, storedPassword);
    }
    return password === storedPassword;
}
