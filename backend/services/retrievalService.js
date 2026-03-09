import Chunk from "../models/Chunk.js";
import { embedText } from "./embeddingService.js";

export async function retrieveRelevantChunks(query, topK = 5) {
  try {
    const queryEmbedding = await embedText(query);

    const totalChunks = await Chunk.countDocuments();
    console.log(`📊 Total chunks in database: ${totalChunks}`);

    if (totalChunks === 0) {
      return [];
    }

    console.log("🔎 Performing vector search...");
    const chunks = await Chunk.aggregate([
      {
        $vectorSearch: {
          index: "index",
          path: "embedding",
          queryVector: queryEmbedding,
          numCandidates: 100,
          limit: topK,
        },
      },
      {
        $project: {
          text: 1,
          source: 1,
          page: 1,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ]);

    return chunks;
  } catch (error) {
    console.error("❌ Vector search error:", error.message);

    if (error.message.includes("index")) {
      console.error("\n🔧 TROUBLESHOOTING:");
      console.error("1. Go to MongoDB Atlas → Search tab");
      console.error(
        '2. Create index named "vector_index" on chunks collection',
      );
      console.error(
        '3. Field mapping: { "embedding": { "type": "knnVector", "dimensions": 768 } }',
      );
    }

    throw error;
  }
}
