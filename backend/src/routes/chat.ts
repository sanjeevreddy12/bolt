import { Router } from "express";
import { llm, message } from "../services/llm";
import { getSystemPrompt } from "../prompts";

const router = Router();

router.post("/", async (req, res) => {
  const userMessages = req.body.messages as any[];

  try {
    const messages: message[] = [
      {
        role: "user",
        content:
          `${getSystemPrompt()}\n\n` +
          userMessages.map((m: any) => m.content).join("\n"),
      },
    ];

    const output = await llm(messages, 8000);

    const response = {
      response: output,
    };

    res.json(response);
  } catch (error) {
    const errorResponse = {
      error: "Failed to process chat request",
    };
    res.status(500).json(errorResponse);
  }
});

export default router;
