import readline from "readline";
import { config } from "./src/config.js";
import { loadAndSplitPDF } from "./src/documentProcessor.js";
import { getEmbeddings, createVectorStore } from "./src/vectorStore.js";
import { createRAGChain } from "./src/ragChain.js";

async function main() {
  const chunks = await loadAndSplitPDF(config.pdfPath);
  const embeddings = getEmbeddings();
  const vectorStore = await createVectorStore(chunks, embeddings, config.vectorStoreType);
  const retriever = vectorStore.asRetriever({ k: 4 });
  const ragChain = await createRAGChain(retriever);

  const cliArg = process.argv[2];
  if (cliArg) {
    const response = await ragChain.invoke({ input: cliArg });
    console.log(response.answer);
    process.exit(0);
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = (q) => new Promise((resolve) => rl.question(q, resolve));

  while (true) {
    const input = await ask("\nAsk a question (or type 'exit' to quit): ");
    if (input.toLowerCase() === "exit") {
      rl.close();
      break;
    }
    if (!input.trim()) continue;

    const response = await ragChain.invoke({ input });
    console.log(`\nAnswer:\n${response.answer}`);
  }
}

main();

function add(a:number,b:number):Number{
  return a+b
}