from langchain.vectorstores import Chroma
from langchain.embeddings import HuggingFaceEmbeddings

def buscar_contexto(pregunta: str):
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    db = Chroma(persist_directory="app/chroma_db", embedding_function=embeddings)
    docs = db.similarity_search(pregunta, k=3)

    contexto = "\n".join([d.page_content for d in docs])
    return context