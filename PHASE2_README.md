# Legal Ease — Phase 2 Implementation

This version adds the nine college-requested Phase 2 features while preserving the existing routes:

Existing routes remain:
- `/`
- `/register`
- `/dashboard`
- `/dashboard/upload`
- `/dashboard/summary`
- `/dashboard/information`
- `/dashboard/clauses`
- `/dashboard/risks`
- `/dashboard/assistant`

New frontend routes:
- `/dashboard/comparison`
- `/dashboard/legal-rag`
- `/dashboard/government-explainer`
- `/dashboard/notifications`
- `/dashboard/retrieval-metrics`

New backend APIs:
- `POST /compare`
- `POST /legal-rag/ask`
- `POST /government/explain`
- `GET /karnataka/notifications`
- `GET /metrics/retrieval`

## Feature mapping

1. Clause classification — TF-IDF + Logistic Regression model in `backend/services/clause_classifier.py` with a local labelled dataset.
2. OCR — PDF pages without text and uploaded images are processed using Tesseract. Page-level OCR confidence is returned.
3. Confidence score — OCR confidence, ML clause-classification confidence and RAG retrieval/answer confidence are exposed.
4. Citations — RAG chunks retain document name, page range and best-effort section heading metadata. Assistant answers receive supporting source cards.
5. Document comparison — `document_comparison_service.py` compares two uploaded versions and reports added, removed and changed blocks.
6. RAG retrieval metrics — Precision@K, Recall@K and MRR are implemented. Add labelled cases to `backend/data/retrieval_evaluation.json` to calculate real project metrics.
7. Legal RAG — separate ChromaDB collection `legal_knowledge`. Put official Acts/Rules PDFs in `backend/legal_knowledge/source_documents` and run `python seed_legal_knowledge.py`.
8. Karnataka government document explainer — uploaded notice/order is simplified with an action-guide format.
9. Karnataka notifications — official-source notification index is exposed through `/karnataka/notifications` and the Notifications page.

## Backend setup

From `backend`:

```cmd
venv\Scripts\python.exe -m pip install -r requirements.txt
venv\Scripts\python.exe -m uvicorn app:app --reload
```

Keep Tesseract installed at the existing Windows path, or set `TESSERACT_CMD` in `.env`.

## Legal RAG data

The project intentionally does not invent legal text. `backend/legal_knowledge/sources.json` lists official India Code sources. Download the official PDFs into `source_documents/` and run:

```cmd
venv\Scripts\python.exe seed_legal_knowledge.py
```

## Retrieval evaluation

`backend/data/retrieval_evaluation.json` starts empty because retrieval metrics require labelled ground truth. A case has the form:

```json
{
  "retrieved": ["chunk-id-1", "chunk-id-2"],
  "relevant": ["chunk-id-2"]
}
```

Do not enter arbitrary values; use manually verified relevant chunks from your evaluation set.
