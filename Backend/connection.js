import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// Import Routes
import adminRoutes from "./routes/AdminRoutes.js";
import clientRoutes from "./routes/ClientRoutes.js";
import freelancerRoutes from "./routes/FreelancerRoutes.js";
import Admin from "./models/admin.js";
import { hashPassword } from "./utils/tokens.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base Route
app.get("/", (req, res) => {
    res.send("API is running...");
});

// Mount Routes
app.use("/api/admin", adminRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/freelancer", freelancerRoutes);

const PORT = process.env.PORT || 3000;

// Admin seed: agar koi Admin na ho to ek Admin create karein
// (taake admin login aur feedback kaam karein)
async function seedAdmin() {
    try {
        const existingAdmin = await Admin.findOne();
        if (existingAdmin) return;

        const adminEmail = (process.env.ADMIN_EMAIL || "admin@trustflow.com").trim().toLowerCase();
        const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

        const admin = new Admin({
            email: adminEmail,
            password: await hashPassword(adminPassword),
            disputes: [],
            supportTickets: [],
            feedbacks: []
        });
        await admin.save();
        console.log("Admin seeded:", adminEmail);
    } catch (error) {
        console.error("Error seeding admin:", error.message);
    }
}

// MongoDB Connection & Server Start
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("Error: MONGODB_URI is not set. Please set it in the .env file (see .env.example). Server will not start.");
} else {
    mongoose.connect(MONGODB_URI)
      .then(async () => {
          console.log("Connected to MongoDB");
          await seedAdmin();
          app.listen(PORT, () => {
              console.log(`Server is running on port ${PORT}`);
          });
      })
      .catch((error) => {
          console.error("Error connecting to MongoDB:", error);
      });
}

export default app;
