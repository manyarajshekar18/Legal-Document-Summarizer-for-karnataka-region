from services.rag_service import search_document

# Ask a question
question = "When should rent be paid?"

# Search the vector database
results = search_document(question)

print("\n========== SEARCH RESULTS ==========\n")

documents = results["documents"][0]

for i, doc in enumerate(documents, start=1):
    print(f"Result {i}:")
    print(doc)
    print("-" * 50)