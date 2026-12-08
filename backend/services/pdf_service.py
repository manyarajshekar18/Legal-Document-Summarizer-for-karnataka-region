import os
import fitz
import pytesseract
from PIL import Image

pytesseract.pytesseract.tesseract_cmd = os.getenv(
    "TESSERACT_CMD",
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)


def calculate_ocr_confidence(image):
    data = pytesseract.image_to_data(
        image,
        lang="eng",
        output_type=pytesseract.Output.DICT
    )
    values = []
    for confidence in data.get("conf", []):
        try:
            value = float(confidence)
            if value >= 0:
                values.append(value)
        except (ValueError, TypeError):
            continue
    return round(sum(values) / len(values), 2) if values else 0.0


def _page_result(page_number, text, ocr_used=False, confidence=None):
    return {
        "page_number": page_number,
        "text": text or "",
        "ocr_used": ocr_used,
        "ocr_confidence": confidence
    }


def perform_ocr(page):
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    image = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    text = pytesseract.image_to_string(image, lang="eng")
    confidence = calculate_ocr_confidence(image)
    return text, confidence


def process_image(image_path):
    image = Image.open(image_path)
    if image.mode != "RGB":
        image = image.convert("RGB")
    text = pytesseract.image_to_string(image, lang="eng")
    confidence = calculate_ocr_confidence(image)
    return {
        "text": text,
        "ocr_used": True,
        "ocr_confidence": confidence,
        "pages": [_page_result(1, text, True, confidence)]
    }


def process_pdf(pdf_path):
    document = fitz.open(pdf_path)
    pages = []
    ocr_confidence_values = []
    ocr_used = False

    for page_number, page in enumerate(document, start=1):
        text = page.get_text()
        if text and text.strip():
            pages.append(_page_result(page_number, text, False, None))
        else:
            ocr_used = True
            ocr_text, confidence = perform_ocr(page)
            pages.append(_page_result(page_number, ocr_text, True, confidence))
            ocr_confidence_values.append(confidence)

    document.close()
    extracted_text = "\n".join(p["text"] for p in pages)
    ocr_confidence = round(sum(ocr_confidence_values) / len(ocr_confidence_values), 2) if ocr_confidence_values else None

    return {
        "text": extracted_text,
        "ocr_used": ocr_used,
        "ocr_confidence": ocr_confidence,
        "pages": pages
    }


def extract_text_from_pdf(pdf_path):
    return process_pdf(pdf_path)["text"]
