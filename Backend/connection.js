import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Import Routes
import adminRoutes from "./routes/AdminRoutes.js";
import clientRoutes from "./routes/ClientRoutes.js";
import freelancerRoutes from "./routes/FreelancerRoutes.js";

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

// MongoDB Connection & Server Start
mongoose.connect("mongodb+srv://ammar_admin:ammar12345@cluster0.vzkatvj.mongodb.net/")
  .then(() => {
      console.log("Connected to MongoDB");
      app.listen(PORT, () => {
          console.log(`Server is running on port ${PORT}`);
      });
  })
  .catch((error) => {
      console.error("Error connecting to MongoDB:", error);
  });

export default app;