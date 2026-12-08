from services.extraction_service import extract_information

document = """
SALE DEED

Seller: Ramesh Kumar

Buyer: Suresh Babu

Survey Number: 123/4B

Plot Number: 45

Khata Number: KH-87654

Property Address:
Yelahanka, Bangalore

Property Area:
2400 sq.ft

Sale Amount:
₹85,00,000

Registration Date:
15/07/2026

Document Number:
BNG-2026-45678
"""

result = extract_information(document)

print(result)