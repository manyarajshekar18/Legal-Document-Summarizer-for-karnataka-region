import os

from dotenv import load_dotenv
from cryptography.fernet import Fernet


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv()


# =========================================================
# DOCUMENT ENCRYPTION KEY
# =========================================================

ENCRYPTION_KEY = os.getenv(
    "DOCUMENT_ENCRYPTION_KEY"
)


if not ENCRYPTION_KEY:
    raise RuntimeError(
        "DOCUMENT_ENCRYPTION_KEY is not configured."
    )


fernet = Fernet(
    ENCRYPTION_KEY.encode()
)


# =========================================================
# ENCRYPT TEXT
# =========================================================

def encrypt_text(text):
    """
    Encrypt document text before storing it.
    """

    if text is None:
        return ""

    encrypted = fernet.encrypt(
        text.encode("utf-8")
    )

    return encrypted.decode("utf-8")


# =========================================================
# DECRYPT TEXT
# =========================================================

def decrypt_text(encrypted_text):
    """
    Decrypt document text after retrieving it.
    """

    if encrypted_text is None:
        return ""

    decrypted = fernet.decrypt(
        encrypted_text.encode("utf-8")
    )

    return decrypted.decode("utf-8")