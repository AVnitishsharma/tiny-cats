import express from "express";
import { askController } from "../controllers/ai.controller.ts";

const router = express.Router();

router.post("/ask", askController);

export default router;