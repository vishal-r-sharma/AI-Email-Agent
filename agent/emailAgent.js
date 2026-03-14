import { createReactAgent } from "@langchain/langgraph/prebuilt";
import llm from "../config/llm.js";
import sendEmailTool from "../tools/sendEmail.tool.js";

const agent = createReactAgent({
  llm,
  tools: [sendEmailTool],
  systemMessage: `
You are an AI email assistant.

When a user asks to send an email:
1. Extract the recipient email.
2. Create a short subject line.
3. Write a professional email in HTML format.

The HTML should include:
- greeting
- body content
- closing signature

Never leave subject or HTML empty.
`
});

export default agent;