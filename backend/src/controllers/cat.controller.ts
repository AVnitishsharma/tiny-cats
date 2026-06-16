import type { Request, Response } from "express";
import { createCatServices, getAllCatsServices, getSingleCatServices, recommendCatServices } from "../service/cat.service.ts";

export const createCatController = async (req: Request, res: Response) => {
  const result = await createCatServices(req.body);

  return res.status(201).json({
    success: true,
    message: "Cat created successfully",
    data: result
  })
};

export const getAllCatsController = async (req: Request, res: Response) => {
  const result = await getAllCatsServices();
  return res.status(200).json({
    success: true,
    message: "AllCats fetched successfully",
    data: result
  })
};

export const getSingleCatController = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const result = await getSingleCatServices(id);
  return res.status(200).json({
    success: true,
    message: "Single Cat fetched successfully",
    data: result
  })
}

export const searchCatController = async (req: Request, res: Response) => {
  const q = req.query.q as string;
  
  const result = await getSingleCatServices(q);
  return res.status(200).json({
    success: true,
    message: "Search Cat fetched successfully",
    data: result
  })
}

// recommendCat
export const recommendCatController = async (req: Request, res: Response) => {
  const { kidsFriendly, aparmentFriendly } = req.body;

  const result = await recommendCatServices(kidsFriendly, aparmentFriendly);
  return res.status(200).json({
    success: true,
    message: "Recommend Cats fetched successfully",
    data: result
  })
}
