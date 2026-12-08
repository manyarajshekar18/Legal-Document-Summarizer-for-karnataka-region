import os
import re
import fitz
import chromadb

from sentence_transformers import SentenceTransformer
from services.encryption_service import encrypt_text


# ============================================================
# PATHS
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

SOURCE_DIR = os.path.join(
    BASE_DIR,
    "legal_knowledge",
    "source_documents"
)

CHROMA_PATH = os.path.join(
    BASE_DIR,
    "chroma_db"
)


# ============================================================
# EMBEDDING MODEL
# ============================================================

print("Loading embedding model...")

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


# ============================================================
# CHROMADB
# ============================================================

client = chromadb.PersistentClient(
    path=CHROMA_PATH
)


collection = client.get_or_create_collection(
    name="legal_knowledge"
)


# ============================================================
# SOURCE METADATA
# ============================================================

SOURCE_METADATA = {

    "Constitution_of_India.pdf": {
        "act_name": "Constitution of India",
        "legal_type": "Constitution",
        "jurisdiction": "India",
        "issuing_authority": "Constituent Assembly of India",
        "source_type": "Primary Law",
        "source_url": ""
    },

    "Consumer_Protection_Act_2019.pdf": {
        "act_name": "Consumer Protection Act, 2019",
        "legal_type": "Act",
        "jurisdiction": "India",
        "issuing_authority": "Government of India",
        "source_type": "Central Act",
        "source_url": ""
    },

    "Indian_Contract_Act_1872.pdf": {
        "act_name": "Indian Contract Act, 1872",
        "legal_type": "Act",
        "jurisdiction": "India",
        "issuing_authority": "Government of India",
        "source_type": "Central Act",
        "source_url": ""
    },

    "Transfer_of_Property_Act_1882.pdf": {
        "act_name": "Transfer of Property Act, 1882",
        "legal_type": "Act",
        "jurisdiction": "India",
        "issuing_authority": "Government of India",
        "source_type": "Central Act",
        "source_url": ""
    }
}


# ============================================================
# CLEAN TEXT
# ============================================================

def clean_text(text):

    if not text:
        return ""

    text = text.replace("\x00", " ")

    # Normalize invisible characters
    text = text.replace("\u200b", " ")
    text = text.replace("\u200c", " ")
    text = text.replace("\u200d", " ")
    text = text.replace("\ufeff", " ")
    text = text.replace("\u00a0", " ")

    # Normalize spaces
    text = re.sub(r"[ \t]+", " ", text)

    # Normalize excessive newlines
    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()


# ============================================================
# CREATE CHUNKS
# ============================================================

def create_chunks(text, max_chars=1800):

    paragraphs = re.split(
        r"\n\s*\n",
        text
    )

    chunks = []
    current = ""

    for paragraph in paragraphs:

        paragraph = paragraph.strip()

        if not paragraph:
            continue

        if (
            len(current)
            + len(paragraph)
            + 2
            <= max_chars
        ):

            if current:
                current += "\n\n"

            current += paragraph

        else:

            if current:
                chunks.append(
                    current.strip()
                )

            current = paragraph

    if current:
        chunks.append(
            current.strip()
        )

    return chunks


# ============================================================
# EXTRACT SECTION / ARTICLE / RULE
# ============================================================

def extract_legal_reference(text, legal_type):

    if not text:
        return {
            "section": "",
            "rule": ""
        }

    # Constitution → Article
    if legal_type == "Constitution":

        article_patterns = [
            r"\bArticle\s+([0-9]+[A-Za-z]?)",
            r"\bARTICLE\s+([0-9]+[A-Za-z]?)"
        ]

        for pattern in article_patterns:

            match = re.search(
                pattern,
                text
            )

            if match:
                return {
                    "section": f"Article {match.group(1)}",
                    "rule": ""
                }

    # Acts → Section
    section_patterns = [
        r"\bSection\s+([0-9]+[A-Za-z]?(?:\([0-9A-Za-z]+\))?)",
        r"\bSECTION\s+([0-9]+[A-Za-z]?(?:\([0-9A-Za-z]+\))?)"
    ]

    for pattern in section_patterns:

        match = re.search(
            pattern,
            text
        )

        if match:
            return {
                "section": f"Section {match.group(1)}",
                "rule": ""
            }

    # Rules
    rule_patterns = [
        r"\bRule\s+([0-9]+[A-Za-z]?)",
        r"\bRULE\s+([0-9]+[A-Za-z]?)"
    ]

    for pattern in rule_patterns:

        match = re.search(
            pattern,
            text
        )

        if match:
            return {
                "section": "",
                "rule": f"Rule {match.group(1)}"
            }

    return {
        "section": "",
        "rule": ""
    }


# ============================================================
# EXTRACT PDF
# ============================================================

def extract_pdf(pdf_path):

    pages = []

    try:

        document = fitz.open(
            pdf_path
        )

        for page_number, page in enumerate(
            document,
            start=1
        ):

            try:

                text = page.get_text(
                    "text"
                )

                text = clean_text(
                    text
                )

                if text:

                    pages.append(
                        {
                            "page": page_number,
                            "text": text
                        }
                    )

            except Exception as error:

                print(
                    f"Warning: Could not read "
                    f"page {page_number}: {error}"
                )

        document.close()

    except Exception as error:

        print(
            f"ERROR opening PDF: {pdf_path}"
        )

        print(error)

        return []

    return pages


# ============================================================
# CLEAR OLD LEGAL KNOWLEDGE
# ============================================================

def clear_collection():

    print()
    print("=" * 70)
    print("CLEARING OLD LEGAL KNOWLEDGE")
    print("=" * 70)

    try:

        existing = collection.get()

        ids = existing.get(
            "ids",
            []
        )

        if ids:

            collection.delete(
                ids=ids
            )

            print(
                f"Deleted {len(ids)} old chunks."
            )

        else:

            print(
                "Collection is already empty."
            )

    except Exception as error:

        print(
            "Error clearing collection:",
            error
        )


# ============================================================
# PROCESS ONE PDF
# ============================================================

def process_pdf(pdf_path):

    filename = os.path.basename(
        pdf_path
    )

    print()
    print("=" * 70)
    print(
        f"PROCESSING: {filename}"
    )
    print("=" * 70)

    # --------------------------------------------------------
    # GET SOURCE METADATA
    # --------------------------------------------------------

    source_info = SOURCE_METADATA.get(
        filename,
        {
            "act_name": os.path.splitext(filename)[0],
            "legal_type": "Other",
            "jurisdiction": "India",
            "issuing_authority": "",
            "source_type": "Legal Source",
            "source_url": ""
        }
    )

    print(
        f"Act / Source: {source_info['act_name']}"
    )

    print(
        f"Legal Type: {source_info['legal_type']}"
    )

    print(
        f"Jurisdiction: {source_info['jurisdiction']}"
    )

    # --------------------------------------------------------
    # EXTRACT PDF
    # --------------------------------------------------------

    pages = extract_pdf(
        pdf_path
    )

    if not pages:

        print(
            "WARNING: No readable text found."
        )

        return 0

    print(
        f"Readable pages: {len(pages)}"
    )

    # --------------------------------------------------------
    # CREATE CHUNKS
    # --------------------------------------------------------

    all_chunks = []

    for page_data in pages:

        page_number = page_data[
            "page"
        ]

        page_text = page_data[
            "text"
        ]

        chunks = create_chunks(
            page_text
        )

        for chunk_index, chunk in enumerate(
            chunks
        ):

            all_chunks.append(
                {
                    "text": chunk,
                    "page": page_number,
                    "chunk_index": chunk_index
                }
            )

    if not all_chunks:

        print(
            "WARNING: No chunks created."
        )

        return 0

    print(
        f"Created {len(all_chunks)} chunks."
    )

    # --------------------------------------------------------
    # EMBEDDING
    #
    # IMPORTANT:
    # Embeddings are generated from PLAINTEXT.
    #
    # Never embed encrypted text.
    # --------------------------------------------------------

    plaintext_chunks = [
        item["text"]
        for item in all_chunks
    ]

    print(
        "Generating embeddings from plaintext..."
    )

    embeddings = model.encode(
        plaintext_chunks,
        show_progress_bar=True
    )

    # --------------------------------------------------------
    # PREPARE CHROMADB DATA
    # --------------------------------------------------------

    ids = []
    documents = []
    metadatas = []

    for index, item in enumerate(
        all_chunks
    ):

        plaintext = item[
            "text"
        ]

        # ----------------------------------------------------
        # DETECT LEGAL REFERENCE
        # ----------------------------------------------------

        legal_reference = extract_legal_reference(
            plaintext,
            source_info["legal_type"]
        )

        # ----------------------------------------------------
        # ENCRYPT ONLY STORED TEXT
        # ----------------------------------------------------

        encrypted_text = encrypt_text(
            plaintext
        )

        # ----------------------------------------------------
        # UNIQUE ID
        # ----------------------------------------------------

        document_id = (
            f"legal_"
            f"{os.path.splitext(filename)[0]}_"
            f"page_{item['page']}_"
            f"chunk_{index}"
        )

        ids.append(
            document_id
        )

        documents.append(
            encrypted_text
        )

        # ----------------------------------------------------
        # METADATA
        # ----------------------------------------------------

        metadatas.append(
            {
                # Main legal identity
                "act_name": source_info[
                    "act_name"
                ],

                "legal_type": source_info[
                    "legal_type"
                ],

                "jurisdiction": source_info[
                    "jurisdiction"
                ],

                # Legal reference
                "section": legal_reference[
                    "section"
                ],

                "rule": legal_reference[
                    "rule"
                ],

                # Notification fields
                # Empty for current Act/Constitution
                "notification_name": "",
                "notification_number": "",

                # Authority and dates
                "issuing_authority": source_info[
                    "issuing_authority"
                ],

                "date": "",

                "effective_date": "",

                # Source information
                "source_document": filename,

                "source_url": source_info[
                    "source_url"
                ],

                "source_type": source_info[
                    "source_type"
                ],

                # Page information
                "page_start": item[
                    "page"
                ],

                "page_end": item[
                    "page"
                ],

                "chunk_index": index
            }
        )

    # --------------------------------------------------------
    # STORE IN CHROMADB
    # --------------------------------------------------------

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings.tolist(),
        metadatas=metadatas
    )

    print(
        f"Stored {len(ids)} encrypted chunks."
    )

    return len(ids)


# ============================================================
# MAIN
# ============================================================

def main():

    print()
    print("=" * 70)
    print("LEGAL KNOWLEDGE BASE SEEDING")
    print("=" * 70)

    # --------------------------------------------------------
    # CHECK SOURCE DIRECTORY
    # --------------------------------------------------------

    if not os.path.exists(
        SOURCE_DIR
    ):

        print(
            "Source directory does not exist:"
        )

        print(
            SOURCE_DIR
        )

        return

    # --------------------------------------------------------
    # GET PDF FILES
    # --------------------------------------------------------

    pdf_files = [
        file
        for file in os.listdir(
            SOURCE_DIR
        )
        if file.lower().endswith(
            ".pdf"
        )
    ]

    if not pdf_files:

        print(
            "No PDFs found in:"
        )

        print(
            SOURCE_DIR
        )

        return

    print()
    print(
        f"Found {len(pdf_files)} PDF files:"
    )

    for file in pdf_files:

        print(
            f" - {file}"
        )

    # --------------------------------------------------------
    # CLEAR OLD COLLECTION
    # --------------------------------------------------------

    clear_collection()

    total_chunks = 0

    # --------------------------------------------------------
    # PROCESS EVERY LEGAL PDF
    # --------------------------------------------------------

    for filename in pdf_files:

        pdf_path = os.path.join(
            SOURCE_DIR,
            filename
        )

        try:

            count = process_pdf(
                pdf_path
            )

            total_chunks += count

        except Exception as error:

            print()
            print(
                f"ERROR processing {filename}:"
            )

            print(error)

    # ========================================================
    # FINAL RESULT
    # ========================================================

    print()
    print("=" * 70)
    print("SEEDING COMPLETE")
    print("=" * 70)

    print(
        f"Total legal knowledge chunks: {total_chunks}"
    )

    print(
        f"ChromaDB collection count: {collection.count()}"
    )

    print("=" * 70)


# ============================================================
# RUN
# ============================================================

if __name__ == "__main__":
    main()