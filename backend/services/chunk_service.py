import re


def create_chunks(text, max_chunk_size=1200):
    """Backward-compatible plain-text chunking."""
    paragraphs = text.split("\n")
    chunks = []
    current_chunk = ""

    for paragraph in paragraphs:
        paragraph = paragraph.strip()
        if not paragraph:
            continue
        if len(current_chunk) + len(paragraph) <= max_chunk_size:
            current_chunk += paragraph + "\n"
        else:
            if current_chunk.strip():
                chunks.append(current_chunk.strip())
            current_chunk = paragraph + "\n"

    if current_chunk.strip():
        chunks.append(current_chunk.strip())
    return chunks


def _looks_like_heading(line):
    line = line.strip()
    if not line or len(line) > 120:
        return False
    if re.match(r"^(section|article|clause|chapter|part)\s+[\w.-]+", line, re.I):
        return True
    if re.match(r"^\d+(?:\.\d+)*[.)]?\s+\S+", line):
        return True
    letters = [c for c in line if c.isalpha()]
    return bool(letters) and len(line.split()) <= 12 and sum(c.isupper() for c in letters) / len(letters) > 0.75


def create_chunks_with_metadata(pages, max_chunk_size=1200):
    """
    Create chunks while preserving page number and a best-effort section heading.
    The original create_chunks() function remains unchanged for compatibility.
    """
    chunks = []
    current = ""
    current_start_page = None
    current_end_page = None
    current_section = ""

    def flush():
        nonlocal current, current_start_page, current_end_page, current_section
        if current.strip():
            chunks.append({
                "text": current.strip(),
                "page_start": current_start_page,
                "page_end": current_end_page,
                "section": current_section or "General"
            })
        current = ""
        current_start_page = None
        current_end_page = None

    for page in pages:
        page_number = page.get("page_number", 1)
        page_text = page.get("text", "") or ""
        section = current_section

        for raw_line in page_text.splitlines():
            line = raw_line.strip()
            if not line:
                continue
            if _looks_like_heading(line):
                section = line[:160]
                current_section = section

            if current_start_page is None:
                current_start_page = page_number
            current_end_page = page_number

            candidate = (current + " " + line).strip() if current else line
            if len(candidate) <= max_chunk_size:
                current = candidate
            else:
                flush()
                current = line
                current_start_page = page_number
                current_end_page = page_number
                current_section = section

    flush()
    return chunks
