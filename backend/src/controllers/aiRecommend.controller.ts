import type { Request, Response } from "express";
import { aiRecommendService } from "../service/aiRecommend.service.ts";

export const aiRecommendController = async (req: Request, res: Response) => {
  const { kidsFriendly, aparmentFriendly } = req.body;

  const result = await aiRecommendService(kidsFriendly, aparmentFriendly);
  return res.status(200).json({
    success: true,
    message: "AI Recommend fetched successfully",
    count: result!.length,
    data: result
  })
}