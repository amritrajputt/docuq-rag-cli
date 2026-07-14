import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { createStuffDocumentsChain } from "@langchain/classic/chains/combine_documents";
import { createRetrievalChain } from "@langchain/classic/chains/retrieval";
import { config } from "./config.js";

export async function getLLM(modelName, temperature = 0) {
  if (config.isGroq) {
    const { ChatGroq } = await import("@langchain/groq");
    return new ChatGroq({
      apiKey: config.groqApiKey,
      model: modelName || "llama-3.3-70b-versatile",
      temperature,
    });
  }

  return new ChatOpenAI({
    openAIApiKey: config.openaiApiKey,
    model: modelName || "gpt-4o-mini",
    temperature,
  });
}

export async function createRAGChain(retriever, llm) {
  const model = llm || await getLLM();

  const prompt = ChatPromptTemplate.fromTemplate(`
Answer the question based only on the context below.
If the answer isn't in the context, say you don't know.

Context: {context}

Question: {input}
`);

  const documentChain = await createStuffDocumentsChain({
    llm: model,
    prompt,
  });

  return await createRetrievalChain({
    retriever,
    combineDocsChain: documentChain,
  });
}
