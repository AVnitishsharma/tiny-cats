import express, { type Request, type Response } from "express";
import cors from "cors";
import { connectDB } from "./config/db.ts";
import catsRouter from "./routes/cat.route.ts";
import aiRouter from "./routes/ai.route.ts";
import aiRecommendRoute from "./routes/aiRecommend.route.ts"
import testMcpRoute from "./routes/testMcp.route.ts"

const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send({
    success: true,
    message: "Hello World",
  });
});

app.use("/api/cat", catsRouter);
app.use("/api/ai", aiRouter);
app.use("/api/aiRecommend", aiRecommendRoute);
app.use("/api/mcp", testMcpRoute)


export default app; 