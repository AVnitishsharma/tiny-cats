import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getCatsTool, recommendCatsTool } from "./tools/recommendCats.tools.ts";


// Create server instance
const server = new McpServer({
  name: "tiny-cats",
  version: "1.0.0",
});


server.registerTool("recommendCatsTool",
  {
    title:"recommend_cats",
    description:"recommend a best cat bread according to the inputs",
    inputSchema:{
      kidsFriendly: z.boolean(),
      aparmentFriendly: z.boolean(),
    }
  },
  async ({kidsFriendly, aparmentFriendly}) => {
    const result = await recommendCatsTool(kidsFriendly, aparmentFriendly);

    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }
  }
);


server.registerTool("getCats",
  {
    title:"get_cats",
    description:"get all cats",
  },
  async () => {
    const result = await getCatsTool();

    return {
      content:[
        {
          type:"text",
          text:JSON.stringify(result)
        }
      ]
    }
  }
);


const transporter = new StdioServerTransport();
await server.connect(transporter);

console.error("starting mcp server");
