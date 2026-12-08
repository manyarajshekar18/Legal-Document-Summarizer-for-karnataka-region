import re
import unicodedata
from difflib import SequenceMatcher


def _normalize_text(text):
    """
    Normalize PDF-extracted text so formatting artifacts do not
    appear as real document changes.
    """

    if not text:
        return ""

    # Unicode normalization
    text = unicodedata.normalize("NFKC", text)

    # Remove zero-width and invisible formatting characters
    invisible_chars = [
        "\u200b",  # Zero Width Space
        "\u200c",  # Zero Width Non-Joiner
        "\u200d",  # Zero Width Joiner
        "\ufeff",  # Zero Width No-Break Space / BOM
        "\u2060",  # Word Joiner
        "\u00a0",  # Non-breaking space
    ]

    for char in invisible_chars:
        text = text.replace(char, " ")

    # Normalize bullet characters
    text = text.replace("•", "●")
    text = text.replace("▪", "●")
    text = text.replace("◦", "●")

    # Normalize whitespace
    text = re.sub(r"[ \t]+", " ", text)

    # Normalize spaces around bullets
    text = re.sub(r"\s*●\s*", " ● ", text)

    # Normalize multiple newlines
    text = re.sub(r"\n\s*\n+", "\n\n", text)

    # Normalize spaces around common punctuation
    text = re.sub(r"\s+([,:;])", r"\1", text)

    return text.strip()


def _paragraphs(text):
    """
    Split document into paragraphs after normalization.
    """

    normalized = _normalize_text(text)

    return [
        paragraph.strip()
        for paragraph in normalized.split("\n\n")
        if paragraph.strip()
    ]


def compare_documents(text_a, text_b):

    a = _paragraphs(text_a)
    b = _paragraphs(text_b)

    matcher = SequenceMatcher(None, a, b)

    added = []
    removed = []
    changed = []

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():

        if tag == "insert":

            added.extend(b[j1:j2])

        elif tag == "delete":

            removed.extend(a[i1:i2])

        elif tag == "replace":

            old_text = "\n".join(a[i1:i2])
            new_text = "\n".join(b[j1:j2])

            # Only report as changed if the normalized content
            # is actually different.
            if old_text.strip() != new_text.strip():

                changed.append(
                    {
                        "old": old_text,
                        "new": new_text
                    }
                )

    similarity = round(matcher.ratio() * 100, 2)

    return {
        "similarity_percent": similarity,

        "added": added,

        "removed": removed,

        "changed": changed,

        "summary": {
            "added_count": len(added),
            "removed_count": len(removed),
            "changed_count": len(changed)
        }
    }