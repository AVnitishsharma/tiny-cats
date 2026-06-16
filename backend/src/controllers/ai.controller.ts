import type { Request, Response } from "express";
import { generateAiResponse } from "../service/gemini.service.ts";

export const askController = async (req: Request, res: Response) => {
  const { prompt } = req.body;

  const result = await generateAiResponse(prompt);
  return res.status(200).json({
    success: true,
    message: "AI Response fetched successfully",
    data: result
  })
}