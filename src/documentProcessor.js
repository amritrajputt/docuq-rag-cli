import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import path from "path";

export async function loadAndSplitPDF(pdfPath, chunkSize = 1000, chunkOverlap = 200) {
  const loader = new PDFLoader(path.resolve(pdfPath));
  const docs = await loader.load();

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize,
    chunkOverlap,
  });

  return await splitter.splitDocuments(docs);
}
