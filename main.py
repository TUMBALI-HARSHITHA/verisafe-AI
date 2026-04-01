import os
import io
import json
from fastapi import FastAPI, UploadFile, File, Form, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import pytesseract
from PIL import Image
from dotenv import load_dotenv

import models
from models import SessionLocal, NewsAnalysis, CommunityComment, Feedback

# AI Libraries (LlamaIndex & Google GenAI)
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, StorageContext
from llama_index.vector_stores.faiss import FaissVectorStore
from llama_index.core.settings import Settings
from llama_index.llms.google_genai import GoogleGenAI
from llama_index.embeddings.google_genai import GoogleGenAIEmbedding
import faiss

load_dotenv()

app = FastAPI()

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Google GenAI Settings
api_key = os.getenv("GOOGLE_API_KEY")
if api_key:
    # Use the 'latest' alias which is most compatible
    llm = GoogleGenAI(model="models/gemini-flash-latest", api_key=api_key)
    embed_model = GoogleGenAIEmbedding(model_name="models/gemini-embedding-001", api_key=api_key)
    
    Settings.llm = llm
    Settings.embed_model = embed_model
    Settings.chunk_size = 512
else:
    print("WARNING: GOOGLE_API_KEY not found in environment variables.")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# RAG Index configuration
def create_rag_index():
    try:
        # Check if data directory exists and has files
        if not os.path.exists("./data") or not os.listdir("./data"):
            print("RAG Info: No data found in ./data directory to index.")
            return None

        documents = SimpleDirectoryReader("./data").load_data()
        
        # Dimensions for Google's latest embeddings is 3072 (for gemini-embedding-001)
        # or 768 for text-embedding-004. Based on my check, it's 3072.
        d = 3072
        faiss_index = faiss.IndexFlatL2(d)
        vector_store = FaissVectorStore(faiss_index=faiss_index)
        storage_context = StorageContext.from_defaults(vector_store=vector_store)
        
        index = VectorStoreIndex.from_documents(
            documents, 
            storage_context=storage_context
        )
        print("RAG Index successfully created with Google GenAI.")
        return index
    except Exception as e:
        import traceback
        print(f"RAG Initialization Error: {e}")
        traceback.print_exc()
        return None

# Global index reference
rag_index = create_rag_index()

class AnalysisResponse(BaseModel):
    id: int
    result: str
    confidence: float
    reasoning: str
    language: str

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_news(
    text: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
    language: str = Form("en"),
    db: Session = Depends(get_db)
):
    final_text = text or ""
    
    # Multimodal: Image to Text (OCR) with Graceful Fallback
    if image:
        try:
            contents = await image.read()
            img = Image.open(io.BytesIO(contents))
            ocr_text = pytesseract.image_to_string(img)
            if ocr_text.strip():
                final_text += f"\n[Extracted from image]:\n{ocr_text.strip()}"
        except Exception as ocr_error:
            print(f"OCR Processing skipped/failed: {ocr_error}")

    if not final_text.strip():
        raise HTTPException(status_code=400, detail="No news content provided.")

    # RAG Logic: Query facts database
    query_engine = rag_index.as_query_engine() if rag_index else None
    rag_context = ""
    if query_engine:
        try:
            rag_response = query_engine.query(f"Fact check this news: {final_text}")
            rag_context = str(rag_response)
        except Exception as rag_err:
            print(f"RAG Retrieval error: {rag_err}")

    # AI Analysis using Google GenAI
    language_instruction = "Respond in English."
    if language == "te":
        language_instruction = "The user preferred language is Telugu (తెలుగు). Please provide the reasoning in Telugu."

    prompt = f"""
    You are a professional fact-checker. 
    Analyze the truthfulness of the following news content based on your knowledge and the provided context.

    [KNOWLEDGE BASE CONTEXT]: 
    {rag_context if rag_context else "No specific matching facts found in our local database."}

    [NEWS TO ANALYZE]:
    {final_text}

    [INSTRUCTIONS]:
    1. Determine if the news is 'Real', 'Fake', or 'Uncertain'.
    2. Assign a confidence score from 0 to 100.
    3. Provide a concise, clear reasoning for your verdict.
    4. {language_instruction}
    5. Respond ONLY with valid JSON.

    [RESPONSE FORMAT]:
    {{
        "result": "Real" | "Fake" | "Uncertain",
        "confidence": <number>,
        "reasoning": "<explanation>"
    }}
    """
    
    try:
        # Use await acomplete for async compatibility in FastAPI
        response = await Settings.llm.acomplete(prompt)
        # Access the text content directly
        res_text = response.text if hasattr(response, 'text') else str(response)
        res_text = res_text.strip()
        
        print("--- DEBUG: RAW AI RESPONSE START ---")
        print(res_text)
        print("--- DEBUG: RAW AI RESPONSE END ---")
        
        # Super-robust JSON extraction
        cleaned_json = ""
        if "{" in res_text and "}" in res_text:
            start = res_text.find("{")
            end = res_text.rfind("}") + 1
            cleaned_json = res_text[start:end]
        else:
            cleaned_json = res_text
            
        res_json = json.loads(cleaned_json)
    except Exception as e:
        print(f"Analysis AI error: {e}")
        res_json = {
            "result": "Uncertain", 
            "confidence": 50, 
            "reasoning": "The AI analysis system encountered an internal parsing error."
        }

    # Store in SQLite
    db_analysis = NewsAnalysis(
        content=final_text,
        language=language,
        result=res_json['result'],
        confidence=res_json['confidence'],
        reasoning=res_json['reasoning']
    )
    db.add(db_analysis)
    db.commit()
    db.refresh(db_analysis)

    return db_analysis

@app.get("/comments/{analysis_id}")
async def get_comments(analysis_id: int, db: Session = Depends(get_db)):
    return db.query(CommunityComment).filter(CommunityComment.analysis_id == analysis_id).all()

@app.post("/comments/{analysis_id}")
async def add_comment(
    analysis_id: int, 
    user_name: str = Form(...), 
    comment: str = Form(...), 
    db: Session = Depends(get_db)
):
    db_comment = CommunityComment(analysis_id=analysis_id, user_name=user_name, comment=comment)
    db.add(db_comment)
    db.commit()
    return {"status": "success"}

@app.post("/feedback")
async def store_feedback(analysis_id: int = Form(...), is_correct: int = Form(...), db: Session = Depends(get_db)):
    db_feedback = Feedback(analysis_id=analysis_id, is_correct=is_correct)
    db.add(db_feedback)
    db.commit()
    return {"status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
