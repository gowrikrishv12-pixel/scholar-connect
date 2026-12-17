from database import get_connection

def insert_scholarships():
    connection = get_connection()
    cursor = connection.cursor()

    scholarships = [
        (
            "National Scholarship Portal - Sample Entry",
            "Government of India",
            "Sample scholarship record for testing ScholarConnect.",
            "Eligibility to be verified using the official notification.",
            "As per official notification",
            "Check official website",
            "https://scholarships.gov.in/"
        ),
        (
            "Post Matric Scholarship - Sample Entry",
            "Government Scholarship",
            "Sample post-matric scholarship record for testing.",
            "Eligibility depends on scheme and category.",
            "As per official notification",
            "Check official website",
            "https://scholarships.gov.in/"
        )
    ]

    cursor.executemany("""
        INSERT INTO scholarships
        (name, provider, description, eligibility, amount, deadline, application_link)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, scholarships)

    connection.commit()
    connection.close()

    print("Sample scholarship data added successfully!")

if __name__ == "__main__":
    insert_scholarships()