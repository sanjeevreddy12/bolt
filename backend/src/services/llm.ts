import { GoogleGenerativeAI } from "@google/generative-ai";

const apikey = process.env.API_KEY;

const Ai = new GoogleGenerativeAI(apikey!);

export interface message {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function llm(
  messages: message[],
  maxTokens: number
): Promise<string> {
  const model = Ai.getGenerativeModel({
    model: "gemini-2.0-flash-lite",
  });
  const chat = model.startChat({
    history: messages.slice(0, -1).map((msg: any) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    })),
  });
  const userMessage = messages[messages.length - 1]!.content;
  const result = await chat.sendMessage(userMessage);
  const response = await result.response;
  return response.text();
}
