# DocuQ 🚀

A modular, high-performance command-line RAG (Retrieval-Augmented Generation) application for chatting interactively with PDF documents. Built using **LangChain**, **Groq (Llama-3.3-70b)**, and **Qdrant** running locally inside Docker.

## Features
- 💬 **Interactive CLI Chat Loop**: Ask multiple questions sequentially without reloading the database or splitting the PDF on every query.
- 🐳 **Qdrant Vector DB in Docker**: Uses Qdrant for storing and retrieving document vectors, complete with Qdrant's built-in web dashboard.
- ⚡ **Groq Inference**: Powered by Groq Cloud API for ultra-fast, state-of-the-art LLM responses.
- 📦 **ES6 Modular Design**: Codebase split into single-responsibility, readable modules.
- 🛠️ **Zero-dependency Embeddings Fallback**: Uses a local fake embeddings helper when no OpenAI API key is set, making the pipeline 100% free to run.

---

## Project Structure
- `index.js` - Main CLI entrypoint running the interactive readline chat loop.
- `src/config.js` - Centralizes environment variable config.
- `src/documentProcessor.js` - Loads and splits the PDF document into chunks.
- `src/vectorStore.js` - Initializes the vector store and sets up embeddings.
- `src/ragChain.js` - Builds prompt templates and wires LangChain combining and retrieval chains.
- `docker-compose.yml` - Sets up local Qdrant container service.

---

## Setup & Running

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Docker & Docker Compose](https://www.docker.com/)
- A Groq API Key (get one from [Groq Console](https://console.groq.com/))

### 2. Installation
Clone this repository and install dependencies:
```bash
npm install
# Or if using pnpm:
pnpm install
```

### 3. Start Qdrant DB
Spin up the local database using Docker:
```bash
docker compose up -d
```
Access the graphical database dashboard at: **`http://localhost:6333/dashboard`**

### 4. Configure Environment
Create a `.env` file in the root directory:
```env
GROQ_API_KEY=gsk_your_groq_api_key_here
VECTOR_STORE_TYPE=qdrant
QDRANT_URL=http://localhost:6333
PDF_PATH=./your_file.pdf
```

### 5. Chat with PDF
Start the interactive session:
```bash
npm start
```
*Type your questions in the console. Type `exit` to quit.*

To run a single query directly from the terminal without entering the interactive loop:
```bash
node index.js "your question here"
```
