import os
import re
import sqlite3
import secrets
from datetime import date
from urllib.parse import urlparse

from flask import (
    Flask, render_template, jsonify, request,
    redirect, url_for, session
)
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_db_connection

app = Flask(__name__)

# session configuration
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(32)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"


# password validation
def valid_password(password):
    if len(password) < 8:
        return "Password must be at least 8 characters long."

    if not re.search(r"\d", password):
        return "Password must contain at least one digit."

    if not re.search(r"[a-z]", password):
        return "Password must contain a lowercase letter."

    if not re.search(r"[A-Z]", password):
        return "Password must contain an uppercase letter."

    if not re.search(r"[!@#$%^&*()\-_=+\[\]{};:,.<>/?]", password):
        return "Password must contain a symbol."

    return None


# homepage
@app.route("/")
def home():
    if "user_id" in session:
        return redirect(url_for("dashboard"))

    return redirect(url_for("login"))


# signup
@app.route("/signup", methods=["GET", "POST"])
def signup():
    message = ""

    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "")

        if not username or len(username) > 50:
            message = "Enter a valid username."
        else:
            message = valid_password(password)

        if not message:
            connection = get_db_connection()

            try:
                connection.execute(
                    """
                    INSERT INTO users (username, password_hash)
                    VALUES (?, ?)
                    """,
                    (username, generate_password_hash(password))
                )

                connection.commit()

            except sqlite3.IntegrityError:
                message = "Username already exists."

            finally:
                connection.close()

            if not message:
                return redirect(url_for("login"))

    return render_template("signup.html", message=message)


# login
@app.route("/login", methods=["GET", "POST"])
def login():
    message = ""

    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "")

        connection = get_db_connection()

        user = connection.execute(
            "SELECT * FROM users WHERE username = ?",
            (username,)
        ).fetchone()

        connection.close()

        if user and check_password_hash(user["password_hash"], password):
            session.clear()
            session["user_id"] = user["id"]
            session["username"] = user["username"]

            return redirect(url_for("dashboard"))

        message = "Invalid username or password."

    return render_template("login.html", message=message)


# dashboard
@app.route("/dashboard")
def dashboard():
    if "user_id" not in session:
        return redirect(url_for("login"))

    return render_template(
        "dashboard.html",
        username=session["username"]
    )


# logout
@app.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return redirect(url_for("login"))


# get current user
@app.route("/api/users", methods=["GET"])
def get_users():
    if "user_id" not in session:
        return jsonify({"error": "Unauthorized"}), 401

    return jsonify({
        "id": session["user_id"],
        "username": session["username"]
    })


# get internships for the logged-in user
@app.route("/api/internships", methods=["GET"])
def get_internships():
    if "user_id" not in session:
        return jsonify({"error": "Unauthorized"}), 401

    connection = get_db_connection()

    internships = connection.execute(
        "SELECT * FROM internships WHERE user_id = ?",
        (session["user_id"],)
    ).fetchall()

    connection.close()

    return jsonify([dict(internship) for internship in internships])



# add an internship
@app.route("/api/internships", methods=["POST"])
def add_internship():
    if "user_id" not in session:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    company = data.get("company")
    position = data.get("position")
    status = data.get("status", "Interested")
    job_url = data.get("job_url", "")
    deadline = data.get("deadline", "")
    notes = data.get("notes", "")

    if not isinstance(company, str) or not company.strip():
        return jsonify({"error": "Company is required"}), 400

    if not isinstance(position, str) or not position.strip():
        return jsonify({"error": "Position is required"}), 400

    valid_statuses = [
        "Interested", "Applied", "Interview",
        "Offer", "Rejected"
    ]

    if status not in valid_statuses:
        return jsonify({"error": "Invalid status"}), 400

    # Validate optional fields
    if not all(isinstance(value, str) for value in
               [job_url, deadline, notes]):
        return jsonify({"error": "Invalid optional fields"}), 400

    job_url = job_url.strip()
    deadline = deadline.strip()
    notes = notes.strip()

    # Validate job posting link
    if job_url:
        try:
            parsed_url = urlparse(job_url)
            if parsed_url.scheme not in ("http", "https") or not parsed_url.hostname:
                return jsonify({"error": "Invalid job posting link"}), 400
        except ValueError:
            return jsonify({"error": "Invalid job posting link"}), 400

    # Validate application deadline
    if deadline:
        try:
            deadline = date.fromisoformat(deadline).isoformat()
        except ValueError:
            return jsonify({"error": "Invalid deadline"}), 400

    connection = get_db_connection()

    try:
        cursor = connection.execute(
            """
            INSERT INTO internships
            (user_id, company, position, status, job_url, deadline, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                session["user_id"],
                company.strip(),
                position.strip(),
                status,
                job_url or None,
                deadline or None,
                notes or None
            )
        )

        connection.commit()
        internship_id = cursor.lastrowid

    finally:
        connection.close()

    return jsonify({
        "message": "Internship added successfully",
        "id": internship_id
    }), 201



# Update an internship's status
@app.route("/api/internships/<int:internship_id>", methods=["PATCH"])
def update_internship(internship_id):
    if "user_id" not in session:
        return jsonify({"error": "Unauthorized"}), 401

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    status = data.get("status")

    valid_statuses = [
        "Interested", "Applied", "Interview",
        "Offer", "Rejected"
    ]

    if status not in valid_statuses:
        return jsonify({"error": "Invalid status"}), 400

    connection = get_db_connection()

    cursor = connection.execute(
        """
        UPDATE internships
        SET status = ?
        WHERE id = ? AND user_id = ?
        """,
        (status, internship_id, session["user_id"])
    )

    if cursor.rowcount == 0:
        connection.close()
        return jsonify({"error": "Internship not found"}), 404

    connection.commit()
    connection.close()

    return jsonify({
        "message": "Internship updated successfully"
    })


# Start Flask
if __name__ == "__main__":
    app.run(debug=True)
