from services.gemini_service import generate_answer

context = """
The tenant shall pay rent before the 7th.
The owner is responsible for maintenance.
"""

question = "When should rent be paid?"

answer = generate_answer(question, context)

print("\nGemini Answer:\n")
print(answer)