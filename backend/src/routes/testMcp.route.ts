import express from "express";
import { testMcpController } from "../controllers/testMcp.controller.ts";

const route = express.Router();

route.get("/test-mcp", testMcpController)

export default route;