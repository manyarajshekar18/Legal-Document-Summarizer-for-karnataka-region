import json

from services.gemini_service import generate_json


def extract_information(document_text):

    prompt = f"""
You are an AI Legal Document Analyzer.

Analyze the legal document carefully.

Your task is to:

1. Identify the document type.
2. Extract ALL important legal information.
3. Return ONLY a valid JSON object.
4. Do NOT write explanations.
5. Do NOT write markdown.
6. Do NOT write code blocks.
7. Do NOT use triple backticks.
8. Do NOT write sentences before or after the JSON.
9. If a field is missing, use null.
10. Include additional fields if they exist in the document.

Examples of fields to extract (depending on document type):

Sale Deed
-------------
document_type
seller_name
buyer_name
survey_number
plot_number
khata_number
property_address
property_area
village
taluk
district
state
east_boundary
west_boundary
north_boundary
south_boundary
sale_amount
stamp_duty
registration_fee
registration_date
document_number
witnesses

Rental Agreement
----------------
document_type
owner_name
tenant_name
monthly_rent
security_deposit
agreement_period
property_address
start_date
end_date

Employment Agreement
--------------------
document_type
employee_name
employer_name
designation
salary
joining_date
probation_period

Return ONLY JSON.

Example:

{{
    "document_type": "Sale Deed",
    "seller_name": "Ramesh Kumar",
    "buyer_name": "Suresh Babu",
    "survey_number": "123/4B",
    "plot_number": "45",
    "khata_number": "KH-87654",
    "property_address": "Yelahanka, Bangalore",
    "property_area": "2400 sq.ft",
    "sale_amount": "8500000",
    "registration_date": "15/07/2026",
    "document_number": "BNG-2026-45678"
}}

Legal Document:

{document_text}
"""

    response = generate_json(prompt)

    # Remove markdown if Gemini accidentally returns it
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
            "message": "Gemini did not return valid JSON.",
            "raw_response": response
        }