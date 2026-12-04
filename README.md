
# Internova - Internship Tracker

Internova is a web-based internship tracking application designed to help students organize, manage, and monitor their internship applications in one centralized location.

Developed as a senior capstone project at Oakland University, Internova provides an intuitive interface for tracking application statuses, managing deadlines, browsing sample internship opportunities, and staying organized throughout the internship search process.

## Features

- **User Authentication** - Create an account and log in using password-based authentication with password hashing.
- **Personalized Dashboard** - View application statistics and manage saved internships.
- **Internship Management** - Save internship opportunities with company names, positions, application statuses, posting links, deadlines, and personal notes.
- **Application Tracking** - Update application statuses as you progress through the hiring process.
- **Browse and Search** - Browse and search sample internship opportunities.
- **Interactive Calendar** - View upcoming internship deadlines on a dynamic calendar.
- **Deadline Notifications** - Receive reminders for approaching application deadlines.
- **User Settings** - Manage deadline notification preferences.
- **User-Specific Data** - Each account maintains its own internship records.
- **Persistent Storage** - Application and account information is stored locally using SQLite.

## Technologies Used

| Category | Technology |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| Database | SQLite |
| UI/UX Design | Figma |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

## Getting Started

Follow the instructions below to install and run Internova on your local machine.

### 1. Prerequisites

Before starting, install the following software:

- [Git](https://git-scm.com/downloads)
- [Python 3](https://www.python.org/downloads/)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

When installing Python on Windows, enable **Add Python to PATH** if the installer provides the option.

### 2. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/Michael6996/Senior-Group-Project.git
cd Senior-Group-Project
```

Switch to the current integrated version of the application:

```bash
git switch integration
```

### 3. Create a Virtual Environment

A virtual environment keeps project dependencies separate from other Python applications on your computer.

**Windows (PowerShell):**

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell prevents the virtual environment from activating, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
```

Then activate the virtual environment again:

```powershell
.\venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv venv
source venv/bin/activate
```

Once activated, your terminal should display `(venv)`.

### 4. Install Dependencies

Install the required Python packages:

```bash
python -m pip install -r requirements.txt
```

### 5. Initialize the Database

Run the database initialization script:

```bash
python init_db.py
```

This creates the local SQLite database, `internships.db`, and initializes the required database tables.

Expected output:

```text
Database initialized successfully!
```

The database is stored locally and is not included in the GitHub repository.

### 6. Run the Application

Start the Flask application:

```bash
python app.py
```

Open your web browser and navigate to:

[http://127.0.0.1:5000/](http://127.0.0.1:5000/)

Create an account or log in to begin using Internova.

To stop the application, press `Ctrl + C` in the terminal.

## Using Internova

1. Create an account using a unique username and a password that meets the displayed security requirements.
2. Log in to access your personalized dashboard.
3. Browse sample internship opportunities or manually add an internship.
4. Enter internship details, including the company, position, application status, posting link, deadline, and notes.
5. Manage saved internships through the **My Applications** section.
6. Update application statuses throughout the hiring process.
7. Use the calendar and notifications to keep track of upcoming deadlines.

## Project Structure

The following structure highlights the primary application files:

```text
Senior-Group-Project/
├── app.py
├── database.py
├── init_db.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   ├── dashboard.html
│   ├── login.html
│   └── signup.html
│
└── static/
    ├── InternovaCSS.css
    ├── logo.png
    ├── script.js
    ├── calendar.js
    ├── alerts.js
    ├── search.js
    ├── settings.js
    └── password.js
```

| File | Description |
| --- | --- |
| `app.py` | Flask application, authentication, and API routes |
| `database.py` | Database connection management |
| `init_db.py` | Database initialization and table creation |
| `requirements.txt` | Required Python dependencies |
| `templates/` | HTML templates for the application |
| `static/` | CSS, JavaScript, images, and frontend functionality |
| `.gitignore` | Prevents local and unnecessary files from being committed |

## Security and Data Management

Internova incorporates several security and data management practices:

- Password hashing instead of plaintext password storage.
- Password complexity requirements.
- Session-based authentication.
- User-specific internship records.
- Server-side input validation.
- Parameterized SQL queries.
- Database files excluded from version control.

Each local installation maintains its own database. User accounts and saved internships are not shared between separate installations.

The application is currently configured for local development and demonstration. Additional security hardening is required before public production deployment.

## Restarting the Application

The full installation process only needs to be completed once.

**Windows (PowerShell):**

```powershell
cd Senior-Group-Project
.\venv\Scripts\Activate.ps1
python app.py
```

**macOS / Linux:**

```bash
cd Senior-Group-Project
source venv/bin/activate
python app.py
```

Visit [http://127.0.0.1:5000/](http://127.0.0.1:5000/) in your browser.


## Development Team

| Team Member | Role and Responsibilities |
| --- | --- |
| Matt Laskowski | Project Lead, Backend Development, Database Management, and System Integration |
| Michael Berceli | Backend Development, Authentication, and Security |
| Dalya Karem | Frontend Development and UI/UX Design |
| Sydney Lum | Frontend Development |
| Athraa Toma | Project Documentation, Testing, and Presentation Materials |
| Suhani Sinha | Backend Development and Senior Capstone Poster Design |

---


**Internova - Your next adventure starts here.**

Oakland University | Senior Capstone Project | Fall 2026
