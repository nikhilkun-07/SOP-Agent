import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";
import Chunk from "../models/Chunk.js";
import { chunkText } from "../utils/chunkText.js";
import { embedDocuments } from "../services/embeddingService.js";

export const uploadSOP = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const dataBuffer = fs.readFileSync(req.file.path);
    const data = await pdf(dataBuffer);

    const chunks = await chunkText(data.text);

    if (chunks.length === 0) {
      throw new Error("No text chunks generated from PDF");
    }

    const vectors = await embedDocuments(chunks);

    if (!vectors || vectors.length === 0) {
      throw new Error("No embeddings generated");
    }

    const chunkDocs = chunks.map((text, i) => ({
      text,
      embedding: vectors[i],
      source: req.file.originalname,
      page: 1,
      uploadedBy: req.user._id,
      metadata: {
        originalName: req.file.originalname,
        uploadDate: new Date(),
        fileSize: req.file.size,
        pages: data.numpages,
      },
    }));

    const savedChunks = await Chunk.insertMany(chunkDocs);
    console.log(`✅ Saved ${savedChunks.length} chunks to database`);

    const sampleChunk = await Chunk.findOne({ source: req.file.originalname });
    if (sampleChunk) {
      const hasEmbedding =
        sampleChunk.embedding && sampleChunk.embedding.length > 0;
    }

    fs.unlinkSync(req.file.path);

    res.json({
      message: "✅ SOP indexed successfully",
      chunks: chunks.length,
      source: req.file.originalname,
    });
  } catch (error) {
    console.error("❌ Upload error:", error);

    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      message: "Failed to process SOP",
      error: error.message,
    });
  }
};

export const listSOPs = async (req, res) => {
  try {
    const sources = await Chunk.distinct("source");

    const sourceDetails = await Promise.all(
      sources.map(async (source) => {
        const count = await Chunk.countDocuments({ source });
        const firstChunk = await Chunk.findOne({ source }).sort({
          createdAt: -1,
        });
        return {
          name: source,
          chunkCount: count,
          uploadedAt: firstChunk?.createdAt || null,
          uploadedBy: firstChunk?.uploadedBy || null,
        };
      }),
    );

    res.json(sourceDetails);
  } catch (error) {
    console.error("List error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const deleteSOP = async (req, res) => {
  try {
    const sourceName = decodeURIComponent(req.params.name);

    const result = await Chunk.deleteMany({ source: sourceName });

    res.json({
      message: `🗑 Deleted ${result.deletedCount} chunks`,
      source: sourceName,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: error.message });
  }
};
