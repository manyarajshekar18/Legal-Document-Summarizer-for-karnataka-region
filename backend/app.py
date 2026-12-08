from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

import shutil
import os
import json

from services.pdf_service import process_pdf
from services.document_processing_service import process_uploaded_file
from services.text_cleaner import clean_text
from services.save_text import save_text
from services.chunk_service import create_chunks, create_chunks_with_metadata
from services.save_chunks import save_chunks
from services.embedding_service import generate_embeddings
from services.vector_store import store_embeddings, clear_document
from services.rag_service import search_document
from services.gemini_service import generate_answer, generate_text
from services.analysis_service import analyze_document
from services.clause_classifier import classify_clauses
from services.document_comparison_service import compare_documents
from services.legal_rag_service import answer_legal_query
from services.government_service import explain_government_document
from services.notification_service import get_notifications
from services.auth_service import register_user, login_user
from services.legal_research_service import answer_legal_research
from services.comparison_insight_service import generate_comparison_insights


# ============================================================
# FASTAPI APP
# ============================================================

app = FastAPI(
    title="Legal Document Summarizer API"
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# UPLOAD FOLDER
# ============================================================

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


# ============================================================
# REQUEST MODELS
# ============================================================

class QuestionRequest(BaseModel):
    question: str
    language: str = "English"


class AuthRequest(BaseModel):
    name: str = ""
    email: EmailStr
    password: str


class LegalRAGRequest(BaseModel):
    question: str
    language: str = "English"


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {
        "message": "Legal Document Summarizer API is Running!"
    }


# ============================================================
# REGISTER
# ============================================================

@app.post("/register")
def register(request: AuthRequest):

    if not request.name.strip():

        return {
            "status": "error",
            "message": "Name is required."
        }

    if len(request.password) < 6:

        return {
            "status": "error",
            "message": "Password must contain at least 6 characters."
        }

    return register_user(
        request.name.strip(),
        request.email,
        request.password
    )


# ============================================================
# LOGIN
# ============================================================

@app.post("/login")
def login(request: AuthRequest):

    return login_user(
        request.email,
        request.password
    )


# ============================================================
# SOURCE CONTEXT
# ============================================================

def _source_context(results):

    documents = results.get(
        "documents",
        [[]]
    )[0]

    metadatas = results.get(
        "metadatas",
        [[]]
    )[0]

    distances = results.get(
        "distances",
        [[]]
    )[0]

    confidences = results.get(
        "confidences",
        [[]]
    )[0]

    blocks = []
    citations = []

    for index, document in enumerate(
        documents
    ):

        meta = (
            metadatas[index]
            if index < len(metadatas)
            else {}
        )

        confidence = (
            confidences[index]
            if index < len(confidences)
            else 0
        )

        source_number = index + 1

        blocks.append(
            f"[Source {source_number}] {document}"
        )

        citations.append(
            {
                "source": source_number,

                "document": meta.get(
                    "document_name",
                    meta.get(
                        "filename",
                        "Uploaded document"
                    )
                ),

                "page_start": meta.get(
                    "page_start"
                ),

                "page_end": meta.get(
                    "page_end"
                ),

                "section": meta.get(
                    "section",
                    "General"
                ),

                "distance": (
                    distances[index]
                    if index < len(distances)
                    else None
                ),

                "confidence": confidence
            }
        )

    return (
        "\n\n".join(blocks),
        citations
    )


# ============================================================
# DOCUMENT RAG / AI ASSISTANT
# ============================================================

@app.post("/ask")
def ask_question(
    request: QuestionRequest
):

    results = search_document(
        request.question
    )

    documents = results.get(
        "documents",
        [[]]
    )[0]

    if not documents:

        return {
            "question": request.question,
            "language": request.language,
            "answer": "No relevant information was found in the uploaded document.",
            "retrieved_chunks": [],
            "citations": [],
            "confidence": 0.0
        }

    context, citations = _source_context(
        results
    )

    answer = generate_answer(
        request.question,
        context,
        request.language
    )

    confidence = (
        round(
            sum(
                c["confidence"]
                for c in citations
            )
            / len(citations),
            4
        )
        if citations
        else 0.0
    )

    return {
        "question": request.question,
        "language": request.language,
        "answer": answer,
        "retrieved_chunks": documents,
        "citations": citations,
        "confidence": confidence
    }


# ============================================================
# SAVE UPLOAD
# ============================================================

def _save_upload(file):

    safe_name = os.path.basename(
        file.filename
    )

    file_path = os.path.join(
        UPLOAD_FOLDER,
        safe_name
    )

    with open(
        file_path,
        "wb"
    ) as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )

    return safe_name, file_path


# ============================================================
# PROCESS AND STORE UPLOADED DOCUMENT
# ============================================================

def _process_and_store(
    file,
    output_language
):

    safe_name, file_path = _save_upload(
        file
    )

    result = process_uploaded_file(
        file_path
    )

    pages = result.get(
        "pages",
        []
    )

    if not result.get(
        "text",
        ""
    ).strip():

        raise ValueError(
            "No text could be extracted from the document."
        )

    cleaned_pages = []

    for page in pages:

        cleaned_pages.append(
            {
                **page,
                "text": clean_text(
                    page.get(
                        "text",
                        ""
                    )
                )
            }
        )

    extracted_text = clean_text(
        "\n".join(
            p["text"]
            for p in cleaned_pages
        )
    )

    # --------------------------------------------------------
    # DOCUMENT ANALYSIS
    # --------------------------------------------------------

    analysis = analyze_document(
        extracted_text,
        output_language
    )

    # --------------------------------------------------------
    # CLAUSE CLASSIFICATION
    # --------------------------------------------------------

    classification = classify_clauses(
        extracted_text
    )

    analysis[
        "clause_classification"
    ] = classification

    # --------------------------------------------------------
    # METRICS
    # --------------------------------------------------------

    analysis["metrics"] = {

        "ocr_confidence": result.get(
            "ocr_confidence"
        ),

        "ocr_used": result.get(
            "ocr_used",
            False
        ),

        "clause_classifier": {

            "model": (
                "TF-IDF + Logistic Regression"
            ),

            "items_classified": len(
                classification
            ),

            "average_confidence": (
                round(
                    sum(
                        x["confidence"]
                        for x in classification
                    )
                    / len(classification),
                    4
                )
                if classification
                else 0.0
            )
        }
    }

    # --------------------------------------------------------
    # SAVE TEXT
    # --------------------------------------------------------

    save_text(
        safe_name,
        extracted_text
    )

    # --------------------------------------------------------
    # CREATE CHUNKS
    # --------------------------------------------------------

    chunks_with_metadata = (
        create_chunks_with_metadata(
            cleaned_pages
        )
    )

    chunks = [
        x["text"]
        for x in chunks_with_metadata
    ]

    metadatas = [

        {
            "chunk_index": i,

            "document_name": safe_name,

            "page_start": x[
                "page_start"
            ],

            "page_end": x[
                "page_end"
            ],

            "section": x[
                "section"
            ],

            "source_type": (
                "uploaded_document"
            )
        }

        for i, x in enumerate(
            chunks_with_metadata
        )
    ]

    if not chunks:

        raise ValueError(
            "No document chunks were created."
        )

    # --------------------------------------------------------
    # EMBEDDINGS
    # --------------------------------------------------------

    embeddings = generate_embeddings(
        chunks
    )

    # --------------------------------------------------------
    # CLEAR PREVIOUS DOCUMENT
    # --------------------------------------------------------

    clear_document(
        "legal_documents"
    )

    # --------------------------------------------------------
    # STORE EMBEDDINGS
    # --------------------------------------------------------

    total_chunks = store_embeddings(
        chunks,
        embeddings,
        metadatas,
        "legal_documents"
    )

    # --------------------------------------------------------
    # SAVE CHUNKS
    # --------------------------------------------------------

    chunk_files = save_chunks(
        safe_name,
        chunks
    )

    return {

        "status": "success",

        "filename": safe_name,

        "output_language": output_language,

        "saved_to": os.path.join(
            "extracted_text",
            os.path.splitext(
                safe_name
            )[0] + ".txt"
        ),

        "total_chunks": total_chunks,

        "chunk_files": chunk_files,

        "text_preview": extracted_text[
            :500
        ],

        "ocr_used": result.get(
            "ocr_used",
            False
        ),

        "ocr_confidence": result.get(
            "ocr_confidence"
        ),

        "page_count": len(
            cleaned_pages
        ),

        "analysis": analysis
    }


# ============================================================
# UPLOAD DOCUMENT
# ============================================================

@app.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    output_language: str = Form("English")
):

    if not file.filename:

        return {
            "status": "error",
            "message": "No file selected."
        }

    try:

        extension = os.path.splitext(
            file.filename
        )[1].lower()

        if extension not in {
            ".pdf",
            ".jpg",
            ".jpeg",
            ".png",
            ".webp"
        }:

            return {
                "status": "error",
                "message": (
                    "Only PDF, JPG, JPEG, PNG "
                    "and WEBP files are supported."
                )
            }

        return _process_and_store(
            file,
            output_language
        )

    except Exception as error:

        print(
            "UPLOAD ERROR:",
            type(error).__name__,
            str(error)
        )

        return {
            "status": "error",
            "message": str(error)
        }


# ============================================================
# DOCUMENT COMPARISON
# ============================================================

@app.post("/compare")
async def compare(
    file_a: UploadFile = File(...),
    file_b: UploadFile = File(...)
):
    try:
        name_a, path_a = _save_upload(file_a)
        name_b, path_b = _save_upload(file_b)

        a = process_uploaded_file(path_a)["text"]
        b = process_uploaded_file(path_b)["text"]

        result = compare_documents(
            clean_text(a),
            clean_text(b)
        )

        # Generate simple human-readable explanations
        insights = generate_comparison_insights(result)

        result["document_a"] = name_a
        result["document_b"] = name_b
        result["insights"] = insights

        return {
            "status": "success",
            **result
        }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }


# ============================================================
# LEGAL RESEARCH
#
# IMPORTANT:
# This is SEPARATE from uploaded-document RAG.
#
# /ask
#       -> uploaded document AI Assistant
#
# /legal-rag/ask
#       -> existing Legal RAG
#
# /legal-research/ask
#       -> new independent Legal Research
# ============================================================

@app.post("/legal-research/ask")
def legal_research(
    request: LegalRAGRequest
):

    return {
        "status": "success",
        **answer_legal_research(
            request.question,
            request.language
        )
    }


# ============================================================
# OLD LEGAL RAG
#
# Kept for backward compatibility.
# ============================================================

@app.post("/legal-rag/ask")
def legal_rag(
    request: LegalRAGRequest
):

    return {
        "status": "success",
        **answer_legal_query(
            request.question,
            request.language
        )
    }


# ============================================================
# GOVERNMENT DOCUMENT EXPLAINER / ACTION GUIDE
# ============================================================

@app.post("/government/explain")
async def government_explain(
    file: UploadFile = File(...),
    language: str = Form("English")
):

    try:

        _, path = _save_upload(
            file
        )

        result = process_uploaded_file(
            path
        )

        text = clean_text(
            result.get(
                "text",
                ""
            )
        )

        if not text:

            return {
                "status": "error",
                "message": (
                    "No text could be extracted "
                    "from the document."
                )
            }

        answer = explain_government_document(
            text,
            language
        )

        return {
            "status": "success",
            "answer": answer,
            "ocr_used": result.get(
                "ocr_used",
                False
            ),
            "ocr_confidence": result.get(
                "ocr_confidence"
            )
        }

    except Exception as error:

        return {
            "status": "error",
            "message": str(error)
        }


# ============================================================
# KARNATAKA NOTIFICATIONS
# ============================================================

@app.get("/karnataka/notifications")
def karnataka_notifications(
    query: str = ""
):

    return {
        "status": "success",
        "notifications": get_notifications(
            query
        )
    }


# ============================================================
# RETRIEVAL METRICS
#
# Backend retained intentionally.
# Frontend does not need to display this.
# ============================================================

@app.get("/metrics/retrieval")
def retrieval_metrics():

    path = os.path.join(
        "data",
        "retrieval_evaluation.json"
    )

    if not os.path.exists(
        path
    ):

        return {
            "status": "success",
            "metrics": {
                "cases": 0,
                "precision_at_k": None,
                "recall_at_k": None,
                "mrr": None
            },
            "message": (
                "Add labelled retrieval cases "
                "to data/retrieval_evaluation.json "
                "to calculate metrics."
            )
        }

    from services.retrieval_metrics_service import (
        evaluate_retrieval
    )

    with open(
        path,
        "r",
        encoding="utf-8"
    ) as f:

        cases = json.load(f)

    return {
        "status": "success",
        "metrics": evaluate_retrieval(
            cases,
            5
        )
    }