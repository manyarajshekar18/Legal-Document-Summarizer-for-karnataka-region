import json
import re

import chromadb

from services.rag_service import model, search_document
from services.gemini_service import generate_text
from services.encryption_service import decrypt_text


# =========================================================
# CHROMADB
# =========================================================

client = chromadb.PersistentClient(
    path="./chroma_db"
)


def get_collection():
    try:
        return client.get_collection(
            name="legal_knowledge"
        )
    except Exception:
        return client.create_collection(
            name="legal_knowledge"
        )


# =========================================================
# UPLOADED DOCUMENT CONTEXT
# =========================================================

def get_uploaded_document_context(
    question,
    top_k=6
):
    """
    Retrieves relevant chunks from the currently
    uploaded document.

    This is used only to understand the user's
    document and question.

    It is NOT treated as legal authority.
    """

    try:

        results = search_document(
            question,
            top_k=top_k
        )

    except Exception as error:

        print(
            "UPLOADED DOCUMENT SEARCH ERROR:",
            error
        )

        return []

    documents = results.get(
        "documents",
        [[]]
    )[0]

    metadatas = results.get(
        "metadatas",
        [[]]
    )[0]

    output = []

    for index, document in enumerate(
        documents
    ):

        metadata = (
            metadatas[index]
            if index < len(metadatas)
            else {}
        )

        output.append({
            "text": document,
            "metadata": metadata or {}
        })

    return output


# =========================================================
# ANALYZE DOCUMENT + QUESTION
# =========================================================

def analyze_document_context(
    document_context,
    question,
    language="English"
):
    """
    Dynamically identifies:

    - document type
    - legal topics
    - important concepts
    - question topic
    - jurisdiction if explicitly stated
    - jurisdiction indicators
    """

    if not document_context:

        return {
            "document_type": "",
            "legal_topics": [],
            "key_terms": [],
            "requested_topic": "",
            "topic_evidence": "",
            "jurisdiction": "",
            "jurisdiction_confidence": "unknown",
            "jurisdiction_evidence": "",
            "explicit_governing_law": ""
        }

    context = "\n\n".join(
        item["text"]
        for item in document_context
    )

    context = context[:15000]

    prompt = f"""
You are the document-understanding component
of LegalEase.

You are NOT answering the legal question yet.

Your task is to understand the uploaded document
and determine what legal area the user's question
belongs to.

USER QUESTION:
{question}

UPLOADED DOCUMENT:
{context}

Return ONLY valid JSON.

Use exactly:

{{
    "document_type": "",
    "legal_topics": [],
    "key_terms": [],
    "requested_topic": "",
    "topic_evidence": "",
    "jurisdiction": "",
    "jurisdiction_confidence": "explicit | inferred | unknown",
    "jurisdiction_evidence": "",
    "explicit_governing_law": ""
}}

RULES:

1. Identify the document type.

Examples:

rental agreement
lease agreement
employment agreement
joining letter
salary slip
quotation
service agreement
loan agreement
insurance document
sale agreement
government notice
invoice
employment contract

2. Identify the legal topics actually present
in the uploaded document.

Examples:

contract
payment
lease
rent
security deposit
employment
salary
wages
termination
notice period
probation
tax
PF
ESI
confidentiality
liability
intellectual property
consumer rights
property
insurance
loan

3. Identify important legal terms.

4. Identify the legal topic of the USER'S QUESTION.

For example:

"What law applies to the security deposit?"

requested_topic:
security deposit

5. Give short evidence from the document for
the requested topic.

6. JURISDICTION:

First check whether the document explicitly states:

- governing law
- applicable law
- jurisdiction
- courts having jurisdiction

If explicitly stated:

jurisdiction_confidence = "explicit"

If not explicit but there are strong indicators
such as statutory references, country-specific
legal terminology or clearly identified legal
framework:

jurisdiction_confidence = "inferred"

If there is insufficient evidence:

jurisdiction_confidence = "unknown"

7. IMPORTANT:

Do NOT determine jurisdiction only from:

- currency
- address
- phone number
- company location
- email address

For example:

Mauritian Rupee alone does NOT prove
Mauritius law.

Indian Rupee alone does NOT prove
Indian law.

8. Never invent a jurisdiction.

9. Never invent an Act or Section.

10. Do not answer the user's question.

Output language:
{language}
"""

    try:

        response = generate_text(
            prompt,
            language
        )

        response = response.strip()

        response = re.sub(
            r"^```json\s*",
            "",
            response,
            flags=re.IGNORECASE
        )

        response = re.sub(
            r"\s*```$",
            "",
            response
        )

        data = json.loads(
            response
        )

        return {
            "document_type": data.get(
                "document_type",
                ""
            ),

            "legal_topics": data.get(
                "legal_topics",
                []
            ),

            "key_terms": data.get(
                "key_terms",
                []
            ),

            "requested_topic": data.get(
                "requested_topic",
                ""
            ),

            "topic_evidence": data.get(
                "topic_evidence",
                ""
            ),

            "jurisdiction": data.get(
                "jurisdiction",
                ""
            ),

            "jurisdiction_confidence": data.get(
                "jurisdiction_confidence",
                "unknown"
            ),

            "jurisdiction_evidence": data.get(
                "jurisdiction_evidence",
                ""
            ),

            "explicit_governing_law": data.get(
                "explicit_governing_law",
                ""
            )
        }

    except Exception as error:

        print(
            "DOCUMENT CONTEXT ANALYSIS ERROR:",
            error
        )

        return {
            "document_type": "",
            "legal_topics": [],
            "key_terms": [],
            "requested_topic": "",
            "topic_evidence": "",
            "jurisdiction": "",
            "jurisdiction_confidence": "unknown",
            "jurisdiction_evidence": "",
            "explicit_governing_law": ""
        }


# =========================================================
# LEGAL KNOWLEDGE SEARCH
# =========================================================

def search_legal_knowledge(
    query,
    top_k=15,
    jurisdiction=None
):
    """
    Dynamically searches the legal knowledge base.

    If jurisdiction is known and supported by metadata,
    Chroma filters the legal sources before semantic
    retrieval.

    Otherwise the complete legal knowledge base is
    searched and a second relevance filter is applied.
    """

    collection = get_collection()

    total = collection.count()

    if total == 0:
        return []

    embedding = model.encode(
        query
    ).tolist()

    # -----------------------------------------------------
    # JURISDICTION FILTER
    # -----------------------------------------------------

    where = None

    if jurisdiction:

        where = {
            "jurisdiction": jurisdiction
        }

    try:

        result = collection.query(
            query_embeddings=[embedding],

            n_results=min(
                top_k,
                total
            ),

            where=where,

            include=[
                "documents",
                "metadatas",
                "distances"
            ]
        )

    except Exception as error:

        print(
            "JURISDICTION FILTER FAILED:",
            error
        )

        # Fallback to normal semantic search
        result = collection.query(
            query_embeddings=[embedding],

            n_results=min(
                top_k,
                total
            ),

            include=[
                "documents",
                "metadatas",
                "distances"
            ]
        )

    documents = result.get(
        "documents",
        [[]]
    )[0]

    metadatas = result.get(
        "metadatas",
        [[]]
    )[0]

    distances = result.get(
        "distances",
        [[]]
    )[0]

    output = []

    for document, metadata, distance in zip(
        documents,
        metadatas,
        distances
    ):

        try:

            document = decrypt_text(
                document
            )

        except Exception:

            pass

        output.append({
            "text": document,
            "metadata": metadata or {},
            "distance": distance
        })

    return output


# =========================================================
# RELEVANCE FILTER
# =========================================================

def filter_relevant_sources(
    question,
    document_info,
    results,
    language="English"
):
    """
    Gemini acts only as a relevance evaluator.

    It does NOT create legal sources.

    It chooses which retrieved legal sources
    actually match the document + question.
    """

    if not results:
        return []

    blocks = []

    for index, result in enumerate(
        results
    ):

        metadata = result.get(
            "metadata",
            {}
        )

        blocks.append(
            f"""
[Source {index + 1}]

Act:
{metadata.get("act_name", metadata.get("document_name", "Unknown"))}

Legal Type:
{metadata.get("legal_type", "Unknown")}

Jurisdiction:
{metadata.get("jurisdiction", "Unknown")}

Section:
{metadata.get("section", "General")}

Topic:
{metadata.get("topic", "General")}

Page:
{metadata.get("page_start", "-")}

Text:
{result.get("text", "")}
"""
        )

    sources_context = "\n".join(
        blocks
    )

    prompt = f"""
You are a legal retrieval evaluator.

Determine which retrieved legal sources are
actually relevant to:

1. The uploaded document
2. The user's question

USER QUESTION:
{question}

DOCUMENT TYPE:
{document_info.get("document_type", "")}

LEGAL TOPICS:
{", ".join(document_info.get("legal_topics", []))}

REQUESTED TOPIC:
{document_info.get("requested_topic", "")}

KEY TERMS:
{", ".join(document_info.get("key_terms", []))}

JURISDICTION:
{document_info.get("jurisdiction", "") or "Unknown"}

LEGAL SOURCES:
{sources_context}

Return ONLY:

{{
    "relevant_sources": [1, 2]
}}

Rules:

- Select only genuinely relevant legal sources.
- Do not select a source merely because it
  contains the word "contract", "payment", etc.
- Do not select unrelated constitutional material.
- Do not invent sources.
- If none are relevant, return [].
- Do not answer the question.

Output language:
{language}
"""

    try:

        response = generate_text(
            prompt,
            language
        )

        response = response.strip()

        response = re.sub(
            r"^```json\s*",
            "",
            response,
            flags=re.IGNORECASE
        )

        response = re.sub(
            r"\s*```$",
            "",
            response
        )

        data = json.loads(
            response
        )

        selected = data.get(
            "relevant_sources",
            []
        )

        if not isinstance(
            selected,
            list
        ):
            return []

        indexes = []

        for value in selected:

            try:

                index = int(value) - 1

                if (
                    0 <= index < len(results)
                    and index not in indexes
                ):
                    indexes.append(index)

            except Exception:

                continue

        return indexes

    except Exception as error:

        print(
            "LEGAL SOURCE FILTER ERROR:",
            error
        )

        return []


# =========================================================
# ANSWER LEGAL QUERY
# =========================================================

def answer_legal_query(
    question,
    language="English"
):

    # =====================================================
    # STEP 1 — GET CURRENT UPLOADED DOCUMENT
    # =====================================================

    document_context = get_uploaded_document_context(
        question,
        top_k=6
    )

    if not document_context:

        return {
            "answer": (
                "Please upload and analyze a document "
                "before using Related Laws."
            ),
            "sources": [],
            "confidence": 0.0,
            "document_context_found": False
        }

    # =====================================================
    # STEP 2 — UNDERSTAND DOCUMENT + QUESTION
    # =====================================================

    document_info = analyze_document_context(
        document_context,
        question,
        language
    )

    document_type = document_info.get(
        "document_type",
        ""
    )

    legal_topics = document_info.get(
        "legal_topics",
        []
    )

    requested_topic = document_info.get(
        "requested_topic",
        ""
    )

    key_terms = document_info.get(
        "key_terms",
        []
    )

    jurisdiction = document_info.get(
        "jurisdiction",
        ""
    )

    jurisdiction_confidence = document_info.get(
        "jurisdiction_confidence",
        "unknown"
    )

    topic_evidence = document_info.get(
        "topic_evidence",
        ""
    )

    # =====================================================
    # DEBUG INFORMATION
    # =====================================================

    print(
        "\n========== LEGAL DOCUMENT ANALYSIS =========="
    )

    print(
        "Document Type:",
        document_type
    )

    print(
        "Legal Topics:",
        legal_topics
    )

    print(
        "Requested Topic:",
        requested_topic
    )

    print(
        "Key Terms:",
        key_terms
    )

    print(
        "Jurisdiction:",
        jurisdiction
    )

    print(
        "Jurisdiction Confidence:",
        jurisdiction_confidence
    )

    print(
        "Explicit Governing Law:",
        document_info.get(
            "explicit_governing_law",
            ""
        )
    )

    print(
        "============================================\n"
    )

    # =====================================================
    # STEP 3 — MAKE SURE QUESTION RELATES TO DOCUMENT
    # =====================================================

    if not requested_topic:

        return {
            "answer": (
                "I could not identify the legal topic "
                "of your question from the uploaded "
                "document."
            ),
            "sources": [],
            "confidence": 0.0,
            "document_context_found": True,
            "document_type": document_type,
            "legal_topics": legal_topics
        }

    # =====================================================
    # STEP 4 — BUILD DYNAMIC LEGAL SEARCH QUERY
    # =====================================================

    legal_search_query = f"""
Legal document type:
{document_type}

Legal topics:
{" ".join(legal_topics)}

Requested legal topic:
{requested_topic}

Important legal terms:
{" ".join(key_terms)}

Question:
{question}

Document evidence:
{topic_evidence}

Find the Acts, Rules, Regulations, Sections
and legal provisions that are relevant to the
legal subject of this document and the user's
question.

Prioritize legal provisions directly related
to the requested topic.

Do not answer the question.
Retrieve legal sources only.
"""

    print(
        "\n========== DYNAMIC LEGAL SEARCH =========="
    )

    print(
        legal_search_query
    )

    print(
        "==========================================\n"
    )

    # =====================================================
    # STEP 5 — SEARCH LEGAL KNOWLEDGE BASE
    # =====================================================

    search_jurisdiction = None

    if (
        jurisdiction
        and jurisdiction_confidence == "explicit"
    ):

        search_jurisdiction = jurisdiction

    results = search_legal_knowledge(
        legal_search_query,
        top_k=15,
        jurisdiction=search_jurisdiction
    )

    if not results:

        return {
            "answer": (
                "No relevant legal provision was found "
                "in the available legal knowledge base."
            ),
            "sources": [],
            "confidence": 0.0,
            "document_context_found": True,
            "document_type": document_type,
            "legal_topics": legal_topics,
            "requested_topic": requested_topic
        }

    # =====================================================
    # STEP 6 — FILTER RETRIEVED SOURCES
    # =====================================================

    relevant_indexes = filter_relevant_sources(
        question,
        document_info,
        results,
        language
    )

    if not relevant_indexes:

        return {
            "answer": (
                "No sufficiently relevant legal "
                "provision was found in the available "
                "legal knowledge base for this question."
            ),
            "sources": [],
            "confidence": 0.0,
            "document_context_found": True,
            "document_type": document_type,
            "legal_topics": legal_topics,
            "requested_topic": requested_topic
        }

    relevant_results = [
        results[index]
        for index in relevant_indexes
    ]

    # =====================================================
    # STEP 7 — BUILD LEGAL CONTEXT
    # =====================================================

    context_blocks = []

    sources = []

    for index, result in enumerate(
        relevant_results
    ):

        metadata = result.get(
            "metadata",
            {}
        )

        source_number = index + 1

        act_name = metadata.get(
            "act_name",
            metadata.get(
                "document_name",
                "Unknown"
            )
        )

        legal_type = metadata.get(
            "legal_type",
            "Legal Provision"
        )

        jurisdiction_name = metadata.get(
            "jurisdiction",
            "Unknown"
        )

        section = metadata.get(
            "section",
            "General"
        )

        topic = metadata.get(
            "topic",
            "General"
        )

        page_start = metadata.get(
            "page_start",
            "-"
        )

        page_end = metadata.get(
            "page_end",
            "-"
        )

        context_blocks.append(
            f"""
[Legal Source {source_number}]

Act / Legal Document:
{act_name}

Legal Type:
{legal_type}

Jurisdiction:
{jurisdiction_name}

Section:
{section}

Topic:
{topic}

Page:
{page_start}-{page_end}

Legal Text:
{result.get("text", "")}
"""
        )

        sources.append({
            "source": source_number,
            "document": act_name,
            "act_name": act_name,
            "legal_type": legal_type,
            "jurisdiction": jurisdiction_name,
            "section": section,
            "topic": topic,
            "page_start": page_start,
            "page_end": page_end
        })

    legal_context = "\n\n".join(
        context_blocks
    )

    # =====================================================
    # STEP 8 — GENERATE FINAL ANSWER
    # =====================================================

    answer_prompt = f"""
You are LegalEase's Related Laws assistant.

The user uploaded a document and asked a question
about the legal provisions related to that document.

IMPORTANT:

The uploaded document is used to understand
the user's context.

The retrieved legal sources are the ONLY authority
for legal claims.

Do NOT use general knowledge outside the supplied
legal sources.

Do NOT invent:

- Acts
- Rules
- Regulations
- Sections
- Case law
- Legal requirements

USER QUESTION:
{question}

UPLOADED DOCUMENT TYPE:
{document_type}

LEGAL TOPICS:
{", ".join(legal_topics)}

REQUESTED TOPIC:
{requested_topic}

DOCUMENT EVIDENCE:
{topic_evidence}

JURISDICTION:
{jurisdiction or "Not established"}

LEGAL KNOWLEDGE SOURCES:
{legal_context}

Answer in simple {language}.

Explain:

1. Which legal provision is relevant.
2. Why it is related to the uploaded document.
3. What it means in simple language.
4. How it relates to the user's question.

Use citations such as:

[Legal Source 1]

[Legal Source 2]

If the retrieved sources do not establish
the answer, clearly say so.

Do not claim that a provision definitely applies
to the user's situation unless the supplied source
supports that conclusion.

Do not provide unsupported legal advice.
"""

    answer = generate_text(
        answer_prompt,
        language
    )

    # =====================================================
    # STEP 9 — BACKEND CONFIDENCE
    # =====================================================

    distances = [
        float(
            result.get(
                "distance",
                1.0
            )
        )
        for result in relevant_results
    ]

    confidence_values = [
        1.0 / (1.0 + distance)
        for distance in distances
    ]

    confidence = (
        round(
            sum(confidence_values)
            / len(confidence_values),
            4
        )
        if confidence_values
        else 0.0
    )

    # =====================================================
    # STEP 10 — FINAL RESPONSE
    # =====================================================

    return {
        "answer": answer,
        "sources": sources,
        "confidence": confidence,
        "document_context_found": True,
        "document_type": document_type,
        "legal_topics": legal_topics,
        "requested_topic": requested_topic,
        "jurisdiction": jurisdiction,
        "jurisdiction_confidence": jurisdiction_confidence
    }