import express from "express";
import { adminLogin } from "../controllers/AdminControllers/adminLoginController.js";
import { customerFeedback } from "../controllers/AdminControllers/customerFeedbackController.js";
import { deleteUser } from "../controllers/AdminControllers/deleteController.js";
import { updateDispute } from "../controllers/AdminControllers/updateDisputeController.js";
import { getDashboardStats } from "../controllers/AdminControllers/getDashboardStatsController.js";
import { getAllUsers } from "../controllers/AdminControllers/getAllUsersController.js";
import { getAllDisputes } from "../controllers/AdminControllers/getAllDisputesController.js";
import { getAllFeedbacks } from "../controllers/AdminControllers/getAllFeedbacksController.js";
import { createDispute } from "../controllers/AdminControllers/createDisputeController.js";
import { authenticate, authorizeRole } from "../middleware/auth.js";

const router = express.Router();

// Admin Authentication
router.post("/login", adminLogin);

// Neeche wali saari routes sirf logged-in Admin ke liye hain
router.use(authenticate, authorizeRole("admin"));

// Dashboard Stats & Users
router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);

// Customer Feedback Management
router.get("/feedback", customerFeedback); // Ya agar post karni ho toh .post use kar sakte hain
router.get("/feedbacks", getAllFeedbacks);

// Disputes
router.get("/disputes", getAllDisputes);
router.post("/dispute", createDispute);

// Update Dispute (Dispute resolution / Evidence update)
router.put("/dispute/update/:disputeId", updateDispute);

// Delete Controller (Admin ya record delete karne ke liye)
router.delete("/delete-user/:role/:id", deleteUser);

export default router;
