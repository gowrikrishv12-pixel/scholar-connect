from pathlib import Path
import sqlite3

DATABASE_NAME = Path(__file__).resolve().parent / "scholarconnect.db"


def get_connection():
    connection = sqlite3.connect(DATABASE_NAME)
    connection.row_factory = sqlite3.Row
    return connection


def create_tables():
    connection = get_connection()
    try:
        cursor = connection.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS scholarships (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                provider TEXT,
                description TEXT,
                eligibility TEXT,
                amount TEXT,
                deadline TEXT,
                application_link TEXT
            )
            """
        )
        connection.commit()
    finally:
        connection.close()


if __name__ == "__main__":
    create_tables()
    print("ScholarConnect database created successfully!")
