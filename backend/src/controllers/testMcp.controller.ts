import type { Request, Response } from "express";
import { getMcpClient } from "../service/testMcp.service.ts";
import { generateAiResponse } from "../service/gemini.service.ts";

export const testMcpController = async (req: Request, res: Response) => {
  
  const client = await getMcpClient();

  const tools = await client.listTools();

  const result: any = await client.callTool({
    name: "recommend_cats",
    arguments: { 
      kidsFriendly: true, 
      aparmentFriendly: true 
    }
  });

  const catdata = result.content[0].text;

  const prompt = `
  avlable cats are ${catdata} recommend a best cat bread according to the inputs
  `
  const response = generateAiResponse(prompt);

  return res.json({
    success: true,
    message: "Tools fetched successfully",
    data: response,
    tools: tools
  })

}