import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import { listChallenges, getChallenge } from "../controllers/challengeController.js";
import { history, submit } from "../controllers/submissionController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/challenges", listChallenges);
router.get("/challenges/:id", getChallenge);
router.post("/challenges/:id/submit", requireAuth, submit);
router.get("/submissions/me", requireAuth, history);
export default router;
