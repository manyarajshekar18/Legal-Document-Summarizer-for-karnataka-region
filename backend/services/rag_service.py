import chromadb
from sentence_transformers import SentenceTransformer
from services.encryption_service import decrypt_text

model = SentenceTransformer("all-MiniLM-L6-v2")
client = chromadb.PersistentClient(path="./chroma_db")


def get_collection(name="legal_documents"):
    return client.get_collection(name=name)


def _confidence_from_distance(distance):
    try:
        return round(max(0.0, min(1.0, 1.0 / (1.0 + float(distance)))), 4)
    except (TypeError, ValueError):
        return 0.0


def search_document(query, top_k=8):
    collection = get_collection("legal_documents")
    total_documents = collection.count()
    if total_documents == 0:
        return {"documents": [[]], "distances": [[]], "metadatas": [[]], "confidences": [[]]}

    query_embedding = model.encode(query).tolist()
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=min(top_k, total_documents),
        include=["documents", "distances", "metadatas"]
    )

    encrypted_documents = results.get("documents", [[]])[0]
    documents = []
    for encrypted_document in encrypted_documents:
        try:
            documents.append(decrypt_text(encrypted_document))
        except Exception:
            documents.append("")

    distances = results.get("distances", [[]])[0]
    confidences = [_confidence_from_distance(d) for d in distances]
    results["documents"] = [documents]
    results["confidences"] = [confidences]
    return results
