import express from "express";
import { addClient } from "../controllers/ClientControllers/addClientController.js";
import { addFeedback } from "../controllers/ClientControllers/addFeedbackController.js";
import { getClientLogin } from "../controllers/ClientControllers/getClientLoginController.js";
import { updateClientProfile } from "../controllers/ClientControllers/updateClientProfileController.js";
import { deleteClientProfile } from "../controllers/ClientControllers/deleteClientProfileController.js";
import { addEscrowDeposit } from "../controllers/ClientControllers/addEscrowDepositController.js";
import { getClientProfile } from "../controllers/ClientControllers/getClientProfileController.js";
import { getClientContracts } from "../controllers/ClientControllers/getClientContractsController.js";
import { approveWork } from "../controllers/ClientControllers/approveWorkController.js";
import { acceptContract } from "../controllers/ClientControllers/acceptContractController.js";
import { rejectContract } from "../controllers/ClientControllers/rejectContractController.js";
import { requestRevision } from "../controllers/ClientControllers/requestRevisionController.js";
import { requestRefund } from "../controllers/ClientControllers/requestRefundController.js";
import { authenticate, authorizeRole } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", addClient);
router.post("/login", getClientLogin);

// Neeche wali saari routes sirf logged-in Client ke liye hain
// (Bistro jaisa — har role ki routes par usi ka role check)
router.use(authenticate, authorizeRole("client"));
router.post("/feedback", addFeedback);
router.post("/escrow-deposit", addEscrowDeposit);
router.post("/approve-work", approveWork);
router.post("/accept-contract", acceptContract);
router.post("/reject-contract", rejectContract);
router.post("/request-revision", requestRevision);
router.post("/request-refund", requestRefund);
// NOTE: /contracts/:clientId ko /:clientId se PEHLE likhna zaroori hai
router.get("/contracts/:clientId", getClientContracts);
router.get("/:clientId", getClientProfile);
router.put("/update/:clientId", updateClientProfile);
router.delete("/delete/:clientId", deleteClientProfile);

export default router;
