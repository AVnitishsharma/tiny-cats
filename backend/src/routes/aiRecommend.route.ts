import express from "express";
import { aiRecommendController } from "../controllers/aiRecommend.controller.ts";

const router = express.Router();

router.post("/recommendByAI", aiRecommendController);

export default router;