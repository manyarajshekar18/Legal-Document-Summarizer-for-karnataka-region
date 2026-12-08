from services.gemini_service import generate_text


def explain_government_document(document_text, language="English"):
    prompt = f"""
Explain this government notice/order/document to a normal citizen in simple {language}.
Do not invent facts. Do not give legal advice. Clearly separate what the document says from general guidance.
Return these headings:
1. What this notice is about
2. Who it affects
3. What the government is asking
4. Important date or deadline
5. What you should do next
6. What happens if you do not act (only if the document states it)
7. Supporting details

DOCUMENT:
{document_text}
"""
    return generate_text(prompt, language)
