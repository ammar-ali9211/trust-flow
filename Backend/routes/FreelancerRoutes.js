import express from "express";
import { addFreelancer } from "../controllers/FreelancerControllers/addFreelancerController.js";
import { getFreelancerLogin } from "../controllers/FreelancerControllers/getFreelancerLoginController.js";
import { updateFreelancerProfile } from "../controllers/FreelancerControllers/updateFreelancerProfileController.js";
import { deleteFreelancerProfile } from "../controllers/FreelancerControllers/deleteFreelancerProfileController.js";
import { addContract } from "../controllers/FreelancerControllers/addContractController.js";
import { updateContract } from "../controllers/FreelancerControllers/updateContractController.js";

const router = express.Router();

router.post("/register", addFreelancer);
router.post("/login", getFreelancerLogin);
router.post("/contract", addContract);
router.put("/update/:freelancerId", updateFreelancerProfile);
router.put("/contract/:contractId", updateContract);
router.delete("/delete/:freelancerId", deleteFreelancerProfile);

export default router;