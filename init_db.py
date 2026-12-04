
import sqlite3

connection = sqlite3.connect("internships.db")
connection.execute("PRAGMA foreign_keys = ON")

connection.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")

connection.execute("""
    CREATE TABLE IF NOT EXISTS internships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        company TEXT NOT NULL,
        position TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Interested',
        job_url TEXT,
        application_date DATE,
        notes TEXT,
        deadline DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
""")

# Update older databases without deleting existing data
columns = [
    column[1]
    for column in connection.execute("PRAGMA table_info(internships)")
]

if "position" not in columns:
    connection.execute(
        "ALTER TABLE internships ADD COLUMN position TEXT NOT NULL DEFAULT ''"
    )

if "deadline" not in columns:
    connection.execute(
        "ALTER TABLE internships ADD COLUMN deadline DATE"
    )

connection.commit()
connection.close()

print("Database initialized successfully!")
