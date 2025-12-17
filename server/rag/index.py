# app/rag/index.py
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import Chroma
from langchain.text_splitter import RecursiveCharacterTextSplitter

def indexar_documentos():
    ruta_datos = "app/data/academia_info.txt"

    with open(ruta_datos, "r", encoding="utf-8") as f:
        docs = f.read()

    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    chunks = splitter.split_text(docs)

    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    db = Chroma.from_texts(chunks, embeddings, persist_directory="app/chroma_db")

    print("✅ Datos indexados en ChromaDB")

if __name__ == "__main__":
    indexar_documentos()