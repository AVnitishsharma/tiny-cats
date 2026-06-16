import type { Request, Response } from "express";
import { getMcpClient } from "../service/testMcp.service.ts";

export const testMcpController = async (req: Request, res: Response) => {
  
  const client = await getMcpClient();

  const tools = await client.listTools();

  return res.json({
    success: true,
    message: "Tools fetched successfully",
    data: tools
  })

}