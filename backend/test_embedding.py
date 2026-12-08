from services.embedding_service import generate_embeddings

sample_chunks = [
    "The tenant shall pay the rent before the 7th of every month.",
    "The owner is responsible for structural repairs.",
    "This agreement may be terminated with 30 days notice."
]

embeddings = generate_embeddings(sample_chunks)

print("Total Embeddings:", len(embeddings))
print("Embedding Dimension:", len(embeddings[0]))