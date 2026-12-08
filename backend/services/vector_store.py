import chromadb
from services.encryption_service import encrypt_text

client = chromadb.PersistentClient(path="./chroma_db")


def get_collection(name="legal_documents"):
    try:
        return client.get_collection(name=name)
    except Exception:
        return client.create_collection(name=name)


def clear_document(collection_name="legal_documents"):
    collection = get_collection(collection_name)
    try:
        existing = collection.get()
        ids = existing.get("ids", [])
        if ids:
            collection.delete(ids=ids)
        return len(ids)
    except Exception as error:
        print("Error clearing ChromaDB:", error)
        return 0


def store_embeddings(chunks, embeddings, metadatas=None, collection_name="legal_documents"):
    collection = get_collection(collection_name)
    ids, documents, stored_metadatas = [], [], []

    for index, chunk in enumerate(chunks):
        text = chunk.get("text", "") if isinstance(chunk, dict) else chunk
        metadata = dict(metadatas[index]) if metadatas and index < len(metadatas) else {}
        metadata.setdefault("chunk_index", index)
        metadata.setdefault("source_type", "uploaded_document")
        ids.append(f"chunk_{index}")
        documents.append(encrypt_text(text))
        stored_metadatas.append(metadata)

    if not documents:
        return 0

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings.tolist() if hasattr(embeddings, "tolist") else embeddings,
        metadatas=stored_metadatas
    )
    return len(documents)
