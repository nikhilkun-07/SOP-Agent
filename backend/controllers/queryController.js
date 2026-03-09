import { retrieveRelevantChunks } from "../services/retrievalService.js";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

let model;
try {
  model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: 0.3,
    maxOutputTokens: 2048,
    topP: 0.95,
    topK: 64,
  });
} catch (error) {
  process.exit(1);
}

export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ message: "Question is required" });
    }
    const relevantChunks = await retrieveRelevantChunks(question, 5);

    if (relevantChunks.length === 0) {
      return res.json({
        answer:
          "No relevant SOPs found. Please ensure SOPs have been uploaded.",
        sources: [],
      });
    }

    const context = relevantChunks
      .map((c) => `[Source: ${c.source}] ${c.text}`)
      .join("\n\n");

    const systemPrompt = `You are an assistant that answers questions based strictly on the provided SOP excerpts. 
Always cite the source at the end of each sentence, like (Source: filename). 
If the answer is not in the context, say "I cannot find this information in the SOPs."
Do not make up information or use external knowledge.`;

    const messages = [
      new SystemMessage(systemPrompt),
      new HumanMessage(`Context:\n${context}\n\nQuestion: ${question}`),
    ];

    const response = await model.invoke(messages);

    res.json({
      answer: response.content,
      sources: relevantChunks.map((c) => ({
        source: c.source,
        text: c.text.length > 150 ? c.text.substring(0, 150) + "..." : c.text,
        score: c.score,
      })),
    });
  } catch (error) {
    if (error.message?.includes("API key") || error.message?.includes("auth")) {
      return res.status(401).json({
        message:
          "Invalid or missing API key. Please check server configuration.",
      });
    }

    if (
      error.message?.includes("quota") ||
      error.message?.includes("rate limit")
    ) {
      return res.status(429).json({
        message: "API rate limit exceeded. Please try again later.",
      });
    }

    if (error.message?.includes("model not found")) {
      return res.status(400).json({
        message:
          'The specified model is not available. Using "gemini-2.5-flash".',
      });
    }

    res.status(500).json({
      message: "Failed to process question",
      error: error.message,
    });
  }
};

export const testModel = async (req, res) => {
  try {
    const testMessage = [
      new HumanMessage("Respond with only the word 'OK' if you are working"),
    ];
    const response = await model.invoke(testMessage);
    res.json({
      status: "success",
      message: "Model is working",
      response: response.content,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
