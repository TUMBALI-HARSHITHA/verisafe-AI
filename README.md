# VeriSafe AI - Backend (FastAPI)

The **VeriSafe AI Backend** is a high-performance Python application built to analyze news content using a combination of **Google Gemini Flash** and **Retrieval-Augmented Generation (RAG)**.

## 🛠️ Core Technology Stack
- **FastAPI**: Main web framework for high-speed API endpoints.
- **LlamaIndex**: Orchestrator for RAG (Retrieval-Augmented Generation).
- **Google GenAI**: LLM and Embedding models (Gemini-1.5-Flash).
- **FAISS**: Vector storage for fast factual retrieval.
- **SQLAlchemy (SQLite)**: Database management for analysis history, comments, and feedback.
- **Pytesseract**: OCR for extraction of news text from images.

## 🏗️ Architecture Overview
The backend receives requests from the Next.js frontend, extracts text from provided images (if any), and queries a local knowledge base (`/data` folder) via FAISS for factual context. It then uses Gemini to generate a verdict ('Real', 'Fake', or 'Uncertain') with a confidence score and reasoning.

## 🚀 Getting Started
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Configure `.env`:
   ```properties
   GOOGLE_API_KEY=your_gemini_api_key
   ```
3. Run the development server:
   ```bash
   python main.py
   ```

---
© 2026 VERISAFE AI // ALL RIGHTS RESERVED
