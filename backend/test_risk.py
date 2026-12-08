from services.risk_service import analyze_risks

document = """
Rental Agreement

Landlord: ABC Properties

Tenant: Silvia Mando

Monthly Rent: $685


Tenant pays electricity and gas.

Landlord pays water and garbage.

Thirty days notice required.

Pets require written permission.
"""

result = analyze_risks(document)

print(result)