import { ChatMistralAI } from "@langchain/mistralai";
import dotenv from "dotenv";

dotenv.config();

const llm = new ChatMistralAI({
  model: "mistral-tiny-latest",
  apiKey: process.env.MISTRAL_API_KEY,
  temperature: 0.7,
});

export default llm;