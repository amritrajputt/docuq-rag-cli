import { OpenAIEmbeddings } from "@langchain/openai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { Embeddings } from "@langchain/core/embeddings";
import { config } from "./config.js";

class FakeEmbeddings extends Embeddings {
  constructor() {
    super({});
  }
  async embedDocuments(documents) {
    return documents.map(() => new Array(1536).fill(0));
  }
  async embedQuery() {
    return new Array(1536).fill(0);
  }
}

export function getEmbeddings() {
  if (config.openaiApiKey) {
    return new OpenAIEmbeddings({
      openAIApiKey: config.openaiApiKey,
    });
  }
  return new FakeEmbeddings();
}

export async function createVectorStore(chunks, embeddings, storeType = "qdrant") {
  const type = storeType.toLowerCase();

  if (type === "qdrant") {
    const { QdrantVectorStore } = await import("@langchain/qdrant");
    return await QdrantVectorStore.fromDocuments(chunks, embeddings, {
      url: config.qdrantUrl,
      collectionName: "pdf-collection",
    });
  }

  if (type === "hnswlib") {
    const { HNSWLib } = await import("@langchain/community/vectorstores/hnswlib");
    return await HNSWLib.fromDocuments(chunks, embeddings);
  }

  return await MemoryVectorStore.fromDocuments(chunks, embeddings);
}
