import json

from services.gemini_service import generate_json


def analyze_document(
    document_text,
    output_language="English"
):

    prompt = f"""
You are an expert AI Legal Document Analyzer.

Analyze the following legal document.

The user wants the output language to be:

{output_language}

IMPORTANT LANGUAGE RULES:

- If output_language is English, generate EVERYTHING in English.
- If output_language is Kannada, generate EVERYTHING in Kannada.
- Translate summaries, clause explanations, recommendations
  and extracted information into the selected language.
- Do NOT mix English and Kannada unless a legal term has no
  common translation.

Return ONLY valid JSON.

Do NOT return markdown.

Do NOT return explanations.

Do NOT use triple backticks.

The JSON MUST follow EXACTLY this structure:

{{
    "document_type": "",

    "summary": "",

    "information": {{}},

    "clauses": [
        {{
            "title": "",
            "summary": ""
        }}
    ],

    "risk_analysis": {{
        "risk_level": "Low | Medium | Medium-High | High",

        "risks": [
            {{
                "severity": "Low | Medium | High",
                "issue": "",
                "recommendation": ""
            }}
        ]
    }}
}}

IMPORTANT:

The value of "risks" MUST ALWAYS be
an ARRAY OF OBJECTS.

The value of "clauses" MUST ALWAYS be
an ARRAY OF OBJECTS.

The "information" field MUST ALWAYS be
a JSON OBJECT.

Do not invent information.

Only extract information that is present
or reasonably identifiable from the document.

Do not invent legal risks.

Only identify risks supported by the document.

The summary must be concise,
accurate and easy to understand.

The document_type must identify
the type of document.

Document:

{document_text}
"""

    # =====================================================
    # GENERATE AI RESPONSE
    # =====================================================

    response = generate_json(prompt)

    if not response:

        return {
            "status": "error",
            "message": "AI returned an empty response."
        }


    response = response.strip()


    # =====================================================
    # REMOVE MARKDOWN CODE FENCES
    # =====================================================

    if response.startswith("```json"):

        response = response.replace(
            "```json",
            "",
            1
        )

        if response.endswith("```"):

            response = response[:-3]

        response = response.strip()


    elif response.startswith("```"):

        response = response.replace(
            "```",
            "",
            1
        )

        if response.endswith("```"):

            response = response[:-3]

        response = response.strip()


    # =====================================================
    # PARSE JSON
    # =====================================================

    try:

        analysis = json.loads(
            response
        )

    except json.JSONDecodeError:

        return {
            "status": "error",
            "message": "AI returned invalid JSON.",
            "raw_response": response
        }


    # =====================================================
    # VALIDATE RESPONSE
    # =====================================================

    if not isinstance(
        analysis,
        dict
    ):

        return {
            "status": "error",
            "message": "AI response is not a JSON object.",
            "raw_response": response
        }


    # =====================================================
    # DEFAULT VALUES
    # =====================================================

    if "document_type" not in analysis:

        analysis["document_type"] = (
            "Unknown Document"
        )


    if "summary" not in analysis:

        analysis["summary"] = ""


    if "information" not in analysis:

        analysis["information"] = {}


    if not isinstance(
        analysis["information"],
        dict
    ):

        analysis["information"] = {}


    if "clauses" not in analysis:

        analysis["clauses"] = []


    if not isinstance(
        analysis["clauses"],
        list
    ):

        analysis["clauses"] = []


    # =====================================================
    # RISK ANALYSIS
    # =====================================================

    if "risk_analysis" not in analysis:

        analysis["risk_analysis"] = {
            "risk_level": "Low",
            "risks": []
        }


    if not isinstance(
        analysis["risk_analysis"],
        dict
    ):

        analysis["risk_analysis"] = {
            "risk_level": "Low",
            "risks": []
        }


    if "risk_level" not in analysis["risk_analysis"]:

        analysis["risk_analysis"]["risk_level"] = "Low"


    if "risks" not in analysis["risk_analysis"]:

        analysis["risk_analysis"]["risks"] = []


    if not isinstance(
        analysis["risk_analysis"]["risks"],
        list
    ):

        analysis["risk_analysis"]["risks"] = []


    # =====================================================
    # RETURN FINAL ANALYSIS
    # =====================================================

    return analysis