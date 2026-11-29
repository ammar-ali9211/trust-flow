import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// JWT secret .env se aata hai. Agar .env mein JWT_SECRET na ho to
// server phir bhi chal sake, is liye ek simple dev secret rakha hai.
// Real project mein .env mein apna lamba secret zaroor likho.
const JWT_SECRET = process.env.JWT_SECRET || "trustflow-dev-secret";

// Login/register ke baad token banata hai.
// Token mein sirf id, role aur email hoti hai — password kabhi nahi.
export function signToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role, email: user.email },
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

// Password check karta hai.
// Purane users ke password plain-text mein save hain — un ke liye
// pehle plain match check karta hai, naye users ke liye bcrypt.
export async function checkPassword(password, storedPassword) {
    const hashed = storedPassword.startsWith("$2a$") || storedPassword.startsWith("$2b$") || storedPassword.startsWith("$2y$");
    if (hashed) {
        return bcrypt.compare(password, storedPassword);
    }
    return password === storedPassword;
}
