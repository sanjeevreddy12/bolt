import { Router } from "express";
import { llm, message } from "../services/llm";
import { BASE_PROMPT } from "../prompts";
import { basePrompt as nodeBasePrompt } from "../defaults/node";
import { basePrompt as reactBasePrompt } from "../defaults/react";

const router = Router();

// Detect if project is node or react
router.post("/", async (req, res) => {
  const prompt = req.body.prompt as string;

  const messages: message[] = [
    {
      role: "user",
      content:
        "Return either node or react based on what do you think this project should be. Only return a single word either 'node' or 'react'. Do not return anything extra\n\n" +
        prompt,
    },
  ];

  try {
    const answer = (await llm(messages, 200)).trim().toLowerCase();

    if (answer === "react") {
      const response = {
        prompts: [
          BASE_PROMPT,
          `Here is an artifact that contains all files of the project visible to you.\nConsider the contents of ALL files in the project.\n\n${reactBasePrompt}\n\nHere is a list of files that exist on the file system but are not being shown to you:\n\n  - .gitignore\n  - package-lock.json\n `,
        ],
        uiPrompts: [reactBasePrompt],
      };
      res.json(response);
    } else if (answer === "node") {
      const response = {
        prompts: [
          BASE_PROMPT,
          `Here is an artifact that contains all files of the project visible to you.\nConsider the contents of ALL files in the project.\n\n${nodeBasePrompt}\n\nHere is a list of files that exist on the file system but are not being shown to you:\n\n  - .gitignore\n  - package-lock.json\n`,
        ],
        uiPrompts: [nodeBasePrompt],
      };
      res.json(response);
    } else {
      const errorResponse = { error: "You can't access this" };
      res.status(403).json(errorResponse);
    }
  } catch (error) {
    const errorResponse = {
      error: "Failed to process template request",
    };
    res.status(500).json(errorResponse);
  }
});

export default router;
