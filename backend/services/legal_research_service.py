import json
import re

import chromadb

from services.rag_service import model
from services.gemini_service import generate_text
from services.encryption_service import decrypt_text


# =========================================================
# CONFIGURATION
# =========================================================

CHROMA_PATH = "./chroma_db"
COLLECTION_NAME = "legal_knowledge"

DISCLAIMER = (
    "This information is for educational and informational "
    "purposes only and should not be considered legal advice."
)

NO_SOURCE_MESSAGE = (
    "I could not find sufficient information in the available "
    "legal sources."
)


# =========================================================
# CHROMADB
# =========================================================

client = chromadb.PersistentClient(
    path=CHROMA_PATH
)


def get_collection():
    """
    Return the separate legal knowledge collection.

    IMPORTANT:
    This collection is completely separate from
    the user's uploaded-document collection.
    """

    try:

        return client.get_collection(
            name=COLLECTION_NAME
        )

    except Exception:

        return client.create_collection(
            name=COLLECTION_NAME
        )


# =========================================================
# QUERY PROCESSING
# =========================================================

def build_semantic_query(
    question,
    language="English"
):
    """
    Convert the user's natural-language question
    into a concise semantic legal-search query.

    This function DOES NOT answer the question.
    It only improves retrieval.
    """

    prompt = f"""
You are a legal information retrieval query processor.

Convert the following user question into a concise
semantic search query for a legal knowledge base.

The knowledge base may contain:

- Acts
- Rules
- Regulations
- Sections
- Government notifications
- Government orders
- Circulars
- Gazette documents
- Official legal provisions

Focus on:

- legal subject
- legal issue
- important legal terms
- Karnataka relevance
- Indian legal relevance
- notification/update terminology where applicable

Do NOT answer the question.

Return ONLY the search query.

USER QUESTION:
{question}

Example:

Question:
"What are the rules for terminating a rental agreement in Karnataka?"

Search query:
"Karnataka rental agreement tenancy termination notice eviction rent law applicable sections"

Question:
"What rights does an employee have if salary is not paid?"

Search query:
"Karnataka employee unpaid salary wages payment employer employee rights applicable labour law"

Question:
"What changed in the latest Karnataka government notification?"

Search query:
"Karnataka latest government notification amendment change effective date notification number"

Output language:
{language}
"""

    try:

        result = generate_text(
            prompt,
            language
        )

        result = result.strip()

        result = re.sub(
            r"^```.*?\n",
            "",
            result
        )

        result = re.sub(
            r"\n```$",
            "",
            result
        )

        if result:

            return result.strip()

    except Exception as error:

        print(
            "QUERY PROCESSING ERROR:",
            error
        )

    # Safe fallback
    return question.strip()


# =========================================================
# SEARCH LEGAL KNOWLEDGE
# =========================================================

def search_legal_knowledge(
    query,
    top_k=15
):
    """
    Semantic search over ONLY the legal knowledge base.

    This does NOT search:
        legal_documents

    Therefore it cannot accidentally use the
    user's uploaded-document RAG.
    """

    collection = get_collection()

    total = collection.count()

    if total == 0:

        return []

    embedding = model.encode(
        query
    ).tolist()

    try:

        result = collection.query(
            query_embeddings=[
                embedding
            ],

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

    except Exception as error:

        print(
            "LEGAL KNOWLEDGE SEARCH ERROR:",
            error
        )

        return []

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

def select_relevant_sources(
    question,
    results,
    language="English"
):
    """
    Use the LLM only as a relevance selector.

    It does NOT generate the final legal answer here.

    This prevents unrelated retrieved documents
    from being passed to the final answer model.
    """

    if not results:

        return []

    source_blocks = []

    for index, result in enumerate(
        results
    ):

        metadata = result.get(
            "metadata",
            {}
        )

        source_blocks.append(
            f"""
[Source {index + 1}]

Law / Act:
{metadata.get("act_name", metadata.get("document_name", "Unknown"))}

Legal Type:
{metadata.get("legal_type", metadata.get("source_type", "Unknown"))}

Section / Rule:
{metadata.get("section", metadata.get("rule", "General"))}

Notification:
{metadata.get("notification_name", "")}

Notification Number:
{metadata.get("notification_number", "")}

Issuing Authority:
{metadata.get("issuing_authority", "")}

Date:
{metadata.get("date", metadata.get("issue_date", ""))}

Effective Date:
{metadata.get("effective_date", "")}

Jurisdiction:
{metadata.get("jurisdiction", "")}

Text:
{result.get("text", "")}
"""
        )

    context = "\n".join(
        source_blocks
    )

    prompt = f"""
You are a legal information retrieval evaluator.

The user asked:

{question}

Below are candidate legal sources retrieved
from the LegalEase legal knowledge base.

Select ONLY sources that are genuinely relevant
to answering the question.

LEGAL SOURCES:

{context}

Return ONLY valid JSON:

{{
    "relevant_sources": [1, 2]
}}

Rules:

1. Select only genuinely relevant sources.

2. Do not select a source simply because it
contains a general legal word such as:
contract, law, government, employee or property.

3. Prefer sources that directly address the
legal issue in the question.

4. Prefer Karnataka sources when the question
specifically concerns Karnataka.

5. Central Indian laws may be selected when
they are relevant to Karnataka.

6. Government notifications should be selected
when the question asks about notifications,
changes, amendments, effective dates or latest
government updates.

7. Do not invent source numbers.

8. If no source is relevant:

{{
    "relevant_sources": []
}}

Do NOT answer the question.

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

        valid_indexes = []

        for value in selected:

            try:

                index = int(value) - 1

                if (
                    0 <= index < len(results)
                    and index not in valid_indexes
                ):

                    valid_indexes.append(
                        index
                    )

            except Exception:

                continue

        return valid_indexes

    except Exception as error:

        print(
            "LEGAL SOURCE FILTER ERROR:",
            error
        )

        return []


# =========================================================
# BUILD SOURCE INFORMATION
# =========================================================

def build_source_metadata(
    result,
    source_number
):
    """
    Normalize source metadata so the frontend
    receives a predictable structure.
    """

    metadata = result.get(
        "metadata",
        {}
    )

    return {
        "source": source_number,

        "act_name": metadata.get(
            "act_name",
            metadata.get(
                "document_name",
                "Unknown"
            )
        ),

        "section": metadata.get(
            "section",
            ""
        ),

        "rule": metadata.get(
            "rule",
            ""
        ),

        "legal_type": metadata.get(
            "legal_type",
            metadata.get(
                "source_type",
                "Legal Source"
            )
        ),

        "notification_name": metadata.get(
            "notification_name",
            ""
        ),

        "notification_number": metadata.get(
            "notification_number",
            ""
        ),

        "issuing_authority": metadata.get(
            "issuing_authority",
            ""
        ),

        "date": metadata.get(
            "date",
            metadata.get(
                "issue_date",
                ""
            )
        ),

        "effective_date": metadata.get(
            "effective_date",
            ""
        ),

        "jurisdiction": metadata.get(
            "jurisdiction",
            ""
        ),

        "source_document": metadata.get(
            "source_document",
            metadata.get(
                "document_name",
                "Unknown"
            )
        ),

        "source_url": metadata.get(
            "source_url",
            ""
        ),

        "page_start": metadata.get(
            "page_start",
            ""
        ),

        "page_end": metadata.get(
            "page_end",
            ""
        )
    }


# =========================================================
# FINAL LEGAL ANSWER
# =========================================================

def generate_legal_answer(
    question,
    relevant_results,
    language="English"
):
    """
    Generate the final answer ONLY from retrieved
    legal sources.
    """

    if not relevant_results:

        return NO_SOURCE_MESSAGE

    context_blocks = []

    for index, result in enumerate(
        relevant_results
    ):

        metadata = result.get(
            "metadata",
            {}
        )

        source_number = index + 1

        context_blocks.append(
            f"""
[Legal Source {source_number}]

Law / Act:
{metadata.get("act_name", metadata.get("document_name", "Unknown"))}

Legal Type:
{metadata.get("legal_type", metadata.get("source_type", "Legal Source"))}

Section:
{metadata.get("section", "")}

Rule:
{metadata.get("rule", "")}

Notification:
{metadata.get("notification_name", "")}

Notification Number:
{metadata.get("notification_number", "")}

Issuing Authority:
{metadata.get("issuing_authority", "")}

Date:
{metadata.get("date", metadata.get("issue_date", ""))}

Effective Date:
{metadata.get("effective_date", "")}

Jurisdiction:
{metadata.get("jurisdiction", "")}

Source Document:
{metadata.get("source_document", metadata.get("document_name", ""))}

Legal Text:
{result.get("text", "")}
"""
        )

    legal_context = "\n\n".join(
        context_blocks
    )

    prompt = f"""
You are LegalEase's Legal Research Assistant.

Your job is to explain legal information in
simple and understandable language.

USER QUESTION:
{question}

RETRIEVED LEGAL SOURCES:
{legal_context}

IMPORTANT SOURCE RULE:

The retrieved legal sources above are the ONLY
authority available to you.

Do NOT use your general legal knowledge.

Do NOT invent:

- Acts
- Rules
- Regulations
- Sections
- Case numbers
- Notifications
- Government orders
- Dates
- Authorities
- Effective dates

If the retrieved sources do not contain
sufficient information to answer the question,
say exactly:

"I could not find sufficient information in the
available legal sources."

Do not fill missing information using
general knowledge.

================================================
ANSWER REQUIREMENTS
================================================

Explain the answer in simple {language}.

Use source references such as:

[Legal Source 1]

[Legal Source 2]

Every important legal claim must be supported
by a retrieved source.

If the question concerns a government notification,
try to explain ONLY when the retrieved sources
contain the information:

1. What the notification is about
2. What changed
3. Previous provision, if available
4. New provision
5. Effective date
6. Who is affected
7. What action may be required

If any of these details are unavailable,
do not invent them.

For normal legal questions explain:

1. Relevant law / Act
2. Relevant section or rule
3. What it means
4. How it relates to the question

Do not present the response as legal advice.

================================================
DISCLAIMER
================================================

At the end include:

{DISCLAIMER}
"""

    try:

        answer = generate_text(
            prompt,
            language
        )

        if not answer:

            return NO_SOURCE_MESSAGE

        return answer.strip()

    except Exception as error:

        print(
            "LEGAL ANSWER GENERATION ERROR:",
            error
        )

        return (
            "I could not generate an answer from "
            "the available legal sources."
        )


# =========================================================
# MAIN FUNCTION
# =========================================================

def answer_legal_research(
    question,
    language="English"
):
    """
    Main Legal Research pipeline.

    IMPORTANT:

    This function DOES NOT access:
        legal_documents

    It searches ONLY:
        legal_knowledge
    """

    question = (
        question or ""
    ).strip()

    if not question:

        return {
            "answer": "Please enter a legal question.",
            "sources": [],
            "search_query": "",
            "retrieved_sources": 0
        }

    print(
        "\n"
        + "=" * 70
    )

    print(
        "LEGAL RESEARCH"
    )

    print(
        "=" * 70
    )

    print(
        "USER QUESTION:"
    )

    print(
        question
    )

    # =====================================================
    # STEP 1 — QUERY PROCESSING
    # =====================================================

    semantic_query = build_semantic_query(
        question,
        language
    )

    print(
        "\nSEMANTIC SEARCH QUERY:"
    )

    print(
        semantic_query
    )

    # =====================================================
    # STEP 2 — VECTOR RETRIEVAL
    # =====================================================

    results = search_legal_knowledge(
        semantic_query,
        top_k=15
    )

    print(
        "\nRETRIEVED LEGAL SOURCES:",
        len(results)
    )

    if not results:

        return {
            "answer": NO_SOURCE_MESSAGE,
            "sources": [],
            "search_query": semantic_query,
            "retrieved_sources": 0
        }

    # =====================================================
    # STEP 3 — RELEVANCE FILTER
    # =====================================================

    relevant_indexes = select_relevant_sources(
        question,
        results,
        language
    )

    print(
        "RELEVANT SOURCES:",
        len(relevant_indexes)
    )

    if not relevant_indexes:

        return {
            "answer": NO_SOURCE_MESSAGE,
            "sources": [],
            "search_query": semantic_query,
            "retrieved_sources": len(results)
        }

    relevant_results = [
        results[index]
        for index in relevant_indexes
    ]

    # =====================================================
    # STEP 4 — FINAL ANSWER
    # =====================================================

    answer = generate_legal_answer(
        question,
        relevant_results,
        language
    )

    # =====================================================
    # STEP 5 — SOURCE METADATA
    # =====================================================

    sources = []

    for index, result in enumerate(
        relevant_results
    ):

        sources.append(
            build_source_metadata(
                result,
                index + 1
            )
        )

    print(
        "\n"
        + "=" * 70
    )

    print(
        "LEGAL RESEARCH COMPLETE"
    )

    print(
        "=" * 70
    )

    return {
        "answer": answer,
        "sources": sources,
        "search_query": semantic_query,
        "retrieved_sources": len(results),
        "relevant_sources": len(relevant_results)
    }