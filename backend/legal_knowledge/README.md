# Legal RAG knowledge base

Put official Acts, Rules, Regulations and legal-provision PDFs in `source_documents/`.
Then run `python seed_legal_knowledge.py` from the backend folder.

The seed list in `sources.json` points to official India Code sources. The application keeps legal knowledge in a separate ChromaDB collection named `legal_knowledge`, so uploaded user documents and legal sources are not mixed.
