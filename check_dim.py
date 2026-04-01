import os
from llama_index.embeddings.google_genai import GoogleGenAIEmbedding
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")
embed_model = GoogleGenAIEmbedding(model_name="models/gemini-embedding-001", api_key=api_key)

embedding = embed_model.get_text_embedding("Hello world")
print(f"Embedding length: {len(embedding)}")
