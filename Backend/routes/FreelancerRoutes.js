import express from "express";
import { addFreelancer } from "../controllers/FreelancerControllers/addFreelancerController.js";
import { getFreelancerLogin } from "../controllers/FreelancerControllers/getFreelancerLoginController.js";
import { updateFreelancerProfile } from "../controllers/FreelancerControllers/updateFreelancerProfileController.js";
import { deleteFreelancerProfile } from "../controllers/FreelancerControllers/deleteFreelancerProfileController.js";
import { addContract } from "../controllers/FreelancerControllers/addContractController.js";
import { updateContract } from "../controllers/FreelancerControllers/updateContractController.js";
import { getFreelancerProfile } from "../controllers/FreelancerControllers/getFreelancerProfileController.js";
import { getFreelancerContracts } from "../controllers/FreelancerControllers/getFreelancerContractsController.js";
import { submitWork } from "../controllers/FreelancerControllers/submitWorkController.js";
import { requestWithdrawal } from "../controllers/FreelancerControllers/requestWithdrawalController.js";
import { authenticate, authorizeRole } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", addFreelancer);
router.post("/login", getFreelancerLogin);

// Neeche wali saari routes sirf logged-in Freelancer ke liye hain
// (Bistro jaisa — har role ki routes par usi ka role check)
router.use(authenticate, authorizeRole("freelancer"));
router.post("/contract", addContract);
router.post("/submit-work", submitWork);
router.post("/withdrawal", requestWithdrawal);
// NOTE: /contracts/:freelancerId ko /:freelancerId se PEHLE likhna zaroori hai
router.get("/contracts/:freelancerId", getFreelancerContracts);
router.get("/:freelancerId", getFreelancerProfile);
router.put("/update/:freelancerId", updateFreelancerProfile);
router.put("/contract/:contractId", updateContract);
router.delete("/delete/:freelancerId", deleteFreelancerProfile);

export default router;
