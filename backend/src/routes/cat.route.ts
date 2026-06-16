import express from "express";
import { createCatController, getAllCatsController, getSingleCatController, recommendCatController, searchCatController } from "../controllers/cat.controller.ts";

const router = express.Router();

router.post("/create", createCatController);
router.post("/recommend", recommendCatController);
router.get("/search", searchCatController);
router.get("/", getAllCatsController);
router.get("/:id", getSingleCatController);
// router.put("/update/:id")
// router.delete("/delete/:id")


export default router;