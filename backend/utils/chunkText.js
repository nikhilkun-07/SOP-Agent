// utils/chunkText.js
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

/**
 * Splits a large text into overlapping chunks using LangChain's recursive splitter.
 * @param {string} text - The full text to split.
 * @param {number} chunkSize - Target size of each chunk in characters (default 1000).
 * @param {number} chunkOverlap - Overlap between chunks in characters (default 200).
 * @returns {Promise<string[]>} Array of text chunks.
 */
export async function chunkText(text, chunkSize = 1000, chunkOverlap = 200) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize,
    chunkOverlap,
    // Optional: specify separators for better splitting (defaults to ["\n\n", "\n", " ", ""])
    separators: ["\n\n", "\n", ".", "!", "?", ",", " ", ""],
  });
  const chunks = await splitter.splitText(text);
  return chunks;
}