import jwt from "jsonwebtoken";

// JWT secret .env se aata hai. Agar .env mein JWT_SECRET na ho to
// server phir bhi chal sake, is liye ek simple dev secret rakha hai.
// Real project mein .env mein apna lamba secret zaroor likho.
const JWT_SECRET = process.env.JWT_SECRET || "trustflow-dev-secret";

// Login/register ke baad token banata hai (Ahmed ke generateToken
// ka pattern: payload pehle banate hain, phir sign karte hain).
// Token mein sirf id, role aur email hoti hai — password kabhi nahi.
// Ahmed ke code jaisa token kabhi expire nahi hota (koi expiresIn nahi).
// Note: Ahmed ke tokens.js mein sirf jwt hai — password hashing
// seedha controllers mein hoti hai, is liye yahan sirf jwt hai.
export const generateToken = (userId, role, email) => {

    const payload = { id: userId, role: role };

    if (email) {
        payload.email = email;
    }

    return jwt.sign(
        payload,
        JWT_SECRET
    );
};
