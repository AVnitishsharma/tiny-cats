import dotenv from "dotenv";
dotenv.config();
import app  from "./app.ts";

const port = process.env.PORT ;

app.listen(3000, () => {
  console.log(`Server is running on port ${port}`);
});