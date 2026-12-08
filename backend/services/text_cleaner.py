import re

def clean_text(text):
    """
    Clean extracted text before sending it to AI.
    """

    # Replace multiple newlines with a single newline
    text = re.sub(r'\n+', '\n', text)

    # Replace multiple spaces/tabs with a single space
    text = re.sub(r'[ \t]+', ' ', text)

    # Remove unwanted special characters
    text = text.replace('\x00', '')

    # Remove leading/trailing whitespace
    text = text.strip()

    return text