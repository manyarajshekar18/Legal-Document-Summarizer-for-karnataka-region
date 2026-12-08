import json

from services.gemini_service import generate_json


def analyze_risks(document_text):

    prompt = f"""
You are an experienced Legal Risk Analysis AI.

Analyze the legal document below.

Your task is to identify legal risks, missing information, unusual clauses, and possible concerns.

Rules:

1. Return ONLY valid JSON.
2. Do NOT return explanations.
3. Do NOT return markdown.
4. Do NOT use triple backticks.
5. If no major risks are found, still mention minor observations.

Return in this format:

{{
    "document_type": "...",
    "risk_level": "Low | Medium | High",
    "risks": [
        {{
            "severity": "Low | Medium | High",
            "issue": "...",
            "recommendation": "..."
        }}
    ]
}}

Examples of things to check:

Property Documents
-------------------
- Missing Survey Number
- Missing Khata Number
- Missing Registration Number
- Missing Witness Details
- Missing Property Boundaries
- Missing Stamp Duty Details
- Missing Encumbrance Details

Rental Agreements
------------------
- Rent not specified
- Deposit missing
- Maintenance clause missing
- Renewal clause missing
- Termination clause missing
- Utility responsibility unclear
- Pet policy missing

Employment Agreements
----------------------
- Salary missing
- Notice period missing
- Confidentiality clause missing
- Termination clause missing

Only report issues that are supported by the document. Do not invent missing information if the document clearly includes it.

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