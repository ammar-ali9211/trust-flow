import express from "express";
import { addClient } from "../controllers/ClientControllers/addClientController.js";
import { addFeedback } from "../controllers/ClientControllers/addFeedbackController.js";
import { getClientLogin } from "../controllers/ClientControllers/getClientLoginController.js";
import { updateClientProfile } from "../controllers/ClientControllers/updateClientProfileController.js";
import { deleteClientProfile } from "../controllers/ClientControllers/deleteClientProfileController.js";
import { addEscrowDeposit } from "../controllers/ClientControllers/addEscrowDepositController.js";

const router = express.Router();

router.post("/register", addClient);
router.post("/login", getClientLogin);
router.post("/feedback", addFeedback);
router.post("/ticket", addFeedback);
router.post("/escrow-deposit", addEscrowDeposit);
router.put("/update/:clientId", updateClientProfile);
router.delete("/delete/:clientId", deleteClientProfile);

export default router;