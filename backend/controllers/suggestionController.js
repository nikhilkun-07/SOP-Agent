import Chunk from "../models/Chunk.js";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import dotenv from "dotenv";
dotenv.config();

let model;
try {
  model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: 0.3,
    maxOutputTokens: 1024,
  });
} catch (error) {
  console.error(
    "❌ Failed to initialize Gemini model for suggestions:",
    error.message,
  );
}

export const getSuggestedQuestions = async (req, res) => {
  try {
    console.log("🔍 Generating suggested questions from SOPs...");

    const sources = await Chunk.distinct("source");

    if (sources.length === 0) {
      return res.json({
        questions: [],
        message: "No SOPs uploaded yet",
        categories: [],
      });
    }

    const sopSamples = await Promise.all(
      sources.slice(0, 5).map(async (source) => {
        const chunks = await Chunk.find({ source }).select("text").limit(3);

        return {
          source,
          samples: chunks.map((c) => c.text.substring(0, 500)),
        };
      }),
    );

    const systemPrompt = `You are an AI assistant that generates relevant questions based on document content. 
Given excerpts from Standard Operating Procedures (SOPs), generate 5-10 specific questions that users might ask about these documents.
Questions should be practical, diverse, and directly related to the content provided.
Return the response as a JSON array of objects with format: 
{
  "category": "Category Name (e.g., Leave Policy, IT Security)",
  "icon": "emoji icon suggestion (e.g., 📅, 🔐, ✈️)",
  "question": "The actual question text",
  "source": "Filename of the SOP this relates to"
}`;

    const context = sopSamples
      .map(
        (s) =>
          `SOP: ${s.source}\nContent excerpts:\n${s.samples.join("\n---\n")}`,
      )
      .join("\n\n======\n\n");

    const messages = [
      new SystemMessage(systemPrompt),
      new HumanMessage(
        `Based on these SOP excerpts, generate relevant questions users would ask:\n\n${context}`,
      ),
    ];

    const response = await model.invoke(messages);

    let questions = [];
    try {
      const jsonMatch = response.content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0]);
      } else {
        questions = generateFallbackQuestions(sources);
      }
    } catch (parseError) {
      console.error("❌ Error parsing AI response:", parseError);
      questions = generateFallbackQuestions(sources);
    }

    const categories = [...new Set(questions.map((q) => q.category))];

    res.json({
      questions: questions.slice(0, 15), // Limit to 15 questions
      categories: categories,
      totalSOPs: sources.length,
    });
  } catch (error) {
    console.error("❌ Error generating suggestions:", error);

    const sources = await Chunk.distinct("source");
    const fallbackQuestions = generateFallbackQuestions(sources);

    res.json({
      questions: fallbackQuestions,
      categories: [...new Set(fallbackQuestions.map((q) => q.category))],
      totalSOPs: sources.length,
      isFallback: true,
    });
  }
};

export const getSOPStats = async (req, res) => {
  try {
    const totalSOPs = await Chunk.distinct("source").then((s) => s.length);
    const totalChunks = await Chunk.countDocuments();

    const recentSOPs = await Chunk.aggregate([
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$source",
          uploadedAt: { $first: "$createdAt" },
          chunkCount: { $sum: 1 },
        },
      },
      { $limit: 5 },
      {
        $project: {
          name: "$_id",
          uploadedAt: 1,
          chunkCount: 1,
          _id: 0,
        },
      },
    ]);

    res.json({
      totalSOPs,
      totalChunks,
      recentSOPs,
    });
  } catch (error) {
    console.error("❌ Error fetching SOP stats:", error);
    res.status(500).json({ message: error.message });
  }
};

function generateFallbackQuestions(sources) {
  const questions = [];
  const categories = {
    Leave: {
      icon: "📅",
      keywords: ["leave", "vacation", "time off", "sick", "holiday"],
    },
    "IT Security": {
      icon: "🔐",
      keywords: ["security", "password", "it-", "vpn", "access"],
    },
    Travel: {
      icon: "✈️",
      keywords: ["travel", "expense", "flight", "hotel", "per diem"],
    },
    HR: {
      icon: "👥",
      keywords: ["hr", "employee", "onboarding", "benefits", "conduct"],
    },
    Finance: {
      icon: "💰",
      keywords: ["finance", "budget", "procurement", "purchase", "vendor"],
    },
    "Customer Service": {
      icon: "🛍️",
      keywords: ["customer", "refund", "return", "support"],
    },
    General: { icon: "📄", keywords: [] },
  };

  sources.forEach((source, index) => {
    const sourceLower = source.toLowerCase();

    let category = "General";
    let icon = "📄";

    for (const [cat, data] of Object.entries(categories)) {
      if (data.keywords.some((keyword) => sourceLower.includes(keyword))) {
        category = cat;
        icon = data.icon;
        break;
      }
    }

    questions.push({
      id: `q-${index}-1`,
      category,
      icon,
      question: `What does ${source.replace(".pdf", "")} say about the main policy?`,
      source,
    });

    questions.push({
      id: `q-${index}-2`,
      category,
      icon,
      question: `What are the key requirements in ${source.replace(".pdf", "")}?`,
      source,
    });

    questions.push({
      id: `q-${index}-3`,
      category,
      icon,
      question: `Summarize the important points from ${source.replace(".pdf", "")}`,
      source,
    });
  });

  return questions;
}
