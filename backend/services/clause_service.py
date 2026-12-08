import json

from services.gemini_service import generate_json


def extract_clauses(document_text):

    prompt = f"""
You are an expert Legal Document Analyzer.

Analyze the legal document below.

Your task is to identify all important legal clauses.

Return ONLY a valid JSON object.

Do NOT return explanations.
Do NOT return markdown.
Do NOT use triple backticks.

The response format must be:

{{
    "document_type": "...",
    "clauses": [
        {{
            "title": "...",
            "summary": "..."
        }}
    ]
}}

Identify clauses such as (when present):

- Parties
- Purpose
- Property Details
- Ownership
- Payment Terms
- Security Deposit
- Utilities
- Maintenance
- Termination
- Penalties
- Confidentiality
- Liability
- Arbitration
- Governing Law
- Pet Policy
- Parking
- Signatures
- Special Conditions

Each summary should be 2–4 lines.

Legal Document:

{document_text}
"""

    response = generate_json(prompt)

    response = response.strip()

    if response.startswith("```json"):
        response = response.replace("```json", "").replace("```", "").strip()

    elif response.startswith("```"):
        response = response.replace("```", "").strip()

    try:
        return json.loads(response)

    except json.JSONDecodeError:
        return {
            "status": "error",
            "raw_response": response
        }