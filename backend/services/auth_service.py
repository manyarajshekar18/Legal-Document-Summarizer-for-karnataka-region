import sqlite3
from datetime import datetime, timedelta, timezone
from jose import jwt
from passlib.context import CryptContext

DATABASE = "users.db"
SECRET_KEY = "legal-document-simplifier-secret-key"
ALGORITHM = "HS256"
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def init_database():
    connection = sqlite3.connect(DATABASE)
    cursor = connection.cursor()
    cursor.execute("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password TEXT NOT NULL, created_at TEXT NOT NULL)")
    connection.commit()
    connection.close()


def register_user(name, email, password):
    init_database()
    connection = sqlite3.connect(DATABASE)
    try:
        connection.execute("INSERT INTO users (name,email,password,created_at) VALUES (?,?,?,?)", (name, email.lower(), pwd_context.hash(password), datetime.now(timezone.utc).isoformat()))
        connection.commit()
        return {"status": "success", "message": "Account created successfully."}
    except sqlite3.IntegrityError:
        return {"status": "error", "message": "An account with this email already exists."}
    finally:
        connection.close()


def login_user(email, password):
    init_database()
    connection = sqlite3.connect(DATABASE)
    row = connection.execute("SELECT id,name,email,password FROM users WHERE email=?", (email.lower(),)).fetchone()
    connection.close()
    if not row or not pwd_context.verify(password, row[3]):
        return {"status": "error", "message": "Invalid email or password."}
    token = jwt.encode({"sub": str(row[0]), "email": row[2], "exp": datetime.now(timezone.utc) + timedelta(hours=8)}, SECRET_KEY, algorithm=ALGORITHM)
    return {"status": "success", "message": "Login successful.", "accessToken": token, "user": {"id": row[0], "name": row[1], "email": row[2]}}


init_database()
