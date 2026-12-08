import json
import re

from services.gemini_service import generate_json


def _clean_json_response(response):
    if not response:
        return {}

    response = response.strip()

    if response.startswith("```json"):
        response = response.replace("```json", "", 1)

    if response.startswith("```"):
        response = response.replace("```", "", 1)

    if response.endswith("```"):
        response = response[:-3]

    response = response.strip()

    try:
        return json.loads(response)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", response, re.DOTALL)

        if match:
            try:
                return json.loads(match.group(0))
            except json.JSONDecodeError:
                pass

    return {}


def generate_comparison_insights(comparison_result):
    """
    Convert raw document differences into short,
    human-readable explanations for the frontend.
    """

    changed = comparison_result.get("changed", []) or []
    added = comparison_result.get("added", []) or []
    removed = comparison_result.get("removed", []) or []

    if not changed and not added and not removed:
        return []

    changes = []

    # ---------------------------------------------------------
    # CHANGED CONTENT
    # ---------------------------------------------------------

    for item in changed[:20]:
        old_text = str(item.get("old", "")).strip()
        new_text = str(item.get("new", "")).strip()

        if not old_text and not new_text:
            continue

        changes.append({
            "type": "changed",
            "old": old_text[:2000],
            "new": new_text[:2000]
        })

    # ---------------------------------------------------------
    # ADDED CONTENT
    # ---------------------------------------------------------

    for item in added[:20]:
        text = str(item).strip()

        if text:
            changes.append({
                "type": "added",
                "old": "",
                "new": text[:2000]
            })

    # ---------------------------------------------------------
    # REMOVED CONTENT
    # ---------------------------------------------------------

    for item in removed[:20]:
        text = str(item).strip()

        if text:
            changes.append({
                "type": "removed",
                "old": text[:2000],
                "new": ""
            })

    if not changes:
        return []

    context = ""

    for index, item in enumerate(changes, start=1):
        context += f"""
CHANGE {index}
TYPE: {item["type"]}

PREVIOUS VERSION:
{item["old"]}

UPDATED VERSION:
{item["new"]}

--------------------------------
"""

    prompt = f"""
You are an AI document comparison assistant for a legal document
analysis application called LegalEase.

The system has already detected differences between two versions
of a document.

Your task is to convert those raw differences into SIMPLE,
HUMAN-READABLE change cards.

IMPORTANT:
- Do NOT compare the documents again.
- Use ONLY the supplied differences.
- Do NOT invent information.
- Do NOT make legal conclusions.
- Do NOT give legal advice.
- Keep explanations short and easy to understand.
- Identify the actual meaning of the change.
- Prefer specific titles such as:
  "Rent amount increased"
  "Notice period increased"
  "Security deposit changed"
  "Termination clause updated"
  "New termination clause added"
  "Salary amount changed"
  "Contract duration changed"
  "New clause added"
  "Clause removed"
- Do not use generic titles such as "Content changed"
  when the actual subject can be understood.
- Return only important meaningful changes.
- Maximum 8 changes.
- Keep each explanation to ONE sentence.

For a changed item:
- title = short description of what changed
- explanation = one simple sentence
- previous_value = short relevant value from previous version
- updated_value = short relevant value from updated version

For an added item:
- title = what was added
- explanation = one simple sentence
- previous_value = ""
- updated_value = the important newly added content/value

For a removed item:
- title = what was removed
- explanation = one simple sentence
- previous_value = the important removed content/value
- updated_value = ""

Return ONLY this JSON:

{{
  "changes": [
    {{
      "type": "changed",
      "title": "Rent amount increased",
      "explanation": "The monthly rent increased from ₹15,000 to ₹18,000 per month.",
      "previous_value": "₹15,000 per month",
      "updated_value": "₹18,000 per month"
    }}
  ]
}}

RAW DIFFERENCES:

{context}
"""

    try:
        response = generate_json(prompt)

        data = _clean_json_response(response)

        result = data.get("changes", [])

        if not isinstance(result, list):
            return []

        cleaned = []

        for item in result[:8]:

            if not isinstance(item, dict):
                continue

            change_type = item.get("type", "changed")

            if change_type not in {
                "changed",
                "added",
                "removed"
            }:
                change_type = "changed"

            title = str(
                item.get("title", "Document content changed")
            ).strip()

            explanation = str(
                item.get("explanation", "")
            ).strip()

            previous_value = str(
                item.get("previous_value", "")
            ).strip()

            updated_value = str(
                item.get("updated_value", "")
            ).strip()

            if not explanation:
                continue

            cleaned.append({
                "type": change_type,
                "title": title,
                "explanation": explanation,
                "previous_value": previous_value,
                "updated_value": updated_value
            })

        return cleaned

    except Exception as error:
        print("COMPARISON INSIGHT ERROR:", error)
        return []