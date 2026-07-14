import "dotenv/config";

const rawOpenaiKey = process.env.OPENAI_API_KEY;
const rawGroqKey = process.env.GROQ_API_KEY;

const isGroq = !!rawGroqKey || (!!rawOpenaiKey && rawOpenaiKey.startsWith("gsk_"));
const groqApiKey = rawGroqKey || (isGroq ? rawOpenaiKey : null);
const openaiApiKey = !isGroq ? rawOpenaiKey : null;

export const config = {
  isGroq,
  groqApiKey,
  openaiApiKey,
  vectorStoreType: process.env.VECTOR_STORE_TYPE || "qdrant",
  qdrantUrl: process.env.QDRANT_URL || "http://localhost:6333",
  pdfPath: process.env.PDF_PATH || "./DAA Unit 3.pdf",
};
