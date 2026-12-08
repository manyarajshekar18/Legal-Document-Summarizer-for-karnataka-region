from sentence_transformers import SentenceTransformer

# Multilingual embedding model (supports Kannada + English + 50+ languages)
model = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")


def generate_embeddings(chunks):
    """
    Generate embeddings for a list of text chunks.
    """

    embeddings = model.encode(chunks)

    return embeddings