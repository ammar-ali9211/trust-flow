import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// JWT secret .env se aata hai. Agar .env mein JWT_SECRET na ho to
// server phir bhi chal sake, is liye ek simple dev secret rakha hai.
// Real project mein .env mein apna lamba secret zaroor likho.
const JWT_SECRET = process.env.JWT_SECRET || "trustflow-dev-secret";

// Login/register ke baad token banata hai (Bistro ke generateToken jaisa).
// Token mein sirf id, role aur email hoti hai — password kabhi nahi.
export function generateToken(id, role, email) {
    return jwt.sign(
        { id: id, role: role, email: email },
        JWT_SECRET,
        { expiresIn: "1d" }
    );
}

// Token ko check karta hai. Galat ya expire token par error deta hai.
export function verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
}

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
