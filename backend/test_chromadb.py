from services.embedding_service import generate_embeddings
from services.vector_store import store_embeddings

chunks = [
    "The tenant shall pay rent before the 7th.",
    "The owner is responsible for maintenance.",
    "The agreement may be terminated after 30 days notice."
]

embeddings = generate_embeddings(chunks)

count = store_embeddings(chunks, embeddings)

print("Stored Chunks:", count)