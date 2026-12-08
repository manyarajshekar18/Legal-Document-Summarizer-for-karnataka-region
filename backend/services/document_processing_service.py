import os
from services.pdf_service import process_pdf, process_image

ALLOWED_EXTENSIONS = {".pdf", ".jpg", ".jpeg", ".png", ".webp"}


def process_uploaded_file(file_path):
    extension = os.path.splitext(file_path)[1].lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError("Unsupported file type. Use PDF, JPG, JPEG, PNG or WEBP.")
    if extension == ".pdf":
        return process_pdf(file_path)
    return process_image(file_path)
