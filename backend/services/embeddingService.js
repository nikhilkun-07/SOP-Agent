import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY is not defined in environment variables");
  process.exit(1);
}

export const embeddings = new GoogleGenerativeAIEmbeddings({
  modelName: "gemini-embedding-001",
  taskType: "retrieval_document",
  apiKey: process.env.GEMINI_API_KEY,
  outputDimensionality: 768,
});

export async function embedText(text) {
  try {
    const embedding = await embeddings.embedQuery(text);
    return embedding;
  } catch (error) {
    console.error("❌ Error embedding text:", error.message);
    throw error;
  }
}

export async function embedDocuments(texts) {
  try {
    if (!texts || texts.length === 0) {
      throw new Error("No texts provided for embedding");
    }

    const embeddings_array = await embeddings.embedDocuments(texts);

    return embeddings_array;
  } catch (error) {
    console.error("❌ Error embedding documents:", error.message);
    throw error;
  }
}
