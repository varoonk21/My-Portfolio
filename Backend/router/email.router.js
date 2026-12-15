import { Router } from "express";
import { handleSendEmail } from "../controllers/email.controllers.js";
import rateLimit from "../middleware/rateLimit.js";

const router = Router();

// Contact form: at most 5 submissions per IP per 15 minutes.
const emailRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });

router.post("/email", emailRateLimit, handleSendEmail);

export default router;
