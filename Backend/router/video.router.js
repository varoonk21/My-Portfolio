import { Router } from "express";
import { handleGetVideo } from "../controllers/video.controllers.js";

const router = Router();

router.get("/video", handleGetVideo);

export default router;
