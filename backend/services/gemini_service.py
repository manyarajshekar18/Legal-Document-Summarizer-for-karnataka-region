import os
from dotenv import load_dotenv
from google import genai

load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")
client = genai.Client(api_key=API_KEY)
MODEL = "gemini-3.5-flash-lite"


def generate_answer(question, context, output_language="English"):
    prompt = f"""
You are an intelligent AI Legal Assistant.
Answer ONLY using the supplied context from the uploaded legal document.
The user wants the response in {output_language}.
Use very simple language that a person without legal knowledge can understand.
Do not invent information and do not give legal advice.
Each important factual statement should end with one or more source tags such as [Source 1] or [Source 2].
If the answer is unavailable, say so clearly.

DOCUMENT CONTEXT:
{context}

USER QUESTION:
{question}
"""
    return generate_text(prompt, output_language)


def generate_json(prompt):
    try:
        response = client.models.generate_content(model=MODEL, contents=prompt)
        return response.text.strip()
    except Exception as e:
        print("===== GEMINI JSON ERROR =====", e)
        return """
{"document_type":null,"summary":"AI analysis is temporarily unavailable.","information":{},"clauses":[],"risk_analysis":{"risk_level":"Unknown","risks":[]}}
"""


def generate_text(prompt, output_language="English"):
    try:
        response = client.models.generate_content(model=MODEL, contents=prompt)
        return response.text.strip()
    except Exception as e:
        print("===== GEMINI TEXT ERROR =====", e)
        return "The AI service is temporarily unavailable. Please try again."
