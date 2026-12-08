import os

EXTRACTED_FOLDER = "extracted_text"

os.makedirs(EXTRACTED_FOLDER, exist_ok=True)

def save_text(filename, text):
    """
    Save extracted text into a .txt file
    """

    txt_filename = os.path.splitext(filename)[0] + ".txt"

    filepath = os.path.join(EXTRACTED_FOLDER, txt_filename)

    with open(filepath, "w", encoding="utf-8") as file:
        file.write(text)

    return filepath