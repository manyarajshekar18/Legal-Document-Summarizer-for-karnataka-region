from services.clause_service import extract_clauses

document = """
SAMPLE RENTAL AGREEMENT

Landlord: ABC Properties

Tenant: Silvia Mando

The tenant agrees to pay $685 every month.

Security deposit is $685.

Pets are allowed with written permission.

The landlord pays water and garbage.

The tenant pays electricity and gas.

The agreement is valid for one year.

Thirty days notice is required to terminate the agreement.
"""

result = extract_clauses(document)

print(result)