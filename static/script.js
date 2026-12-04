
// Store internships retrieved from the database
let savedInternships = [];

// Retrieve internships from the database
async function loadInternships() {
    try {
        const response = await fetch("/api/internships");

        if (!response.ok) {
            throw new Error("Failed to load internships");
        }

        savedInternships = await response.json();

        console.log("Internships from database:", savedInternships);

        renderApplications();
        updateStats();
        updateCalendarDeadlines(savedInternships);
        renderUpcomingDeadlines();
        renderDeadlineAlerts();

    } catch (error) {
        console.error("Error loading internships:", error);
    }
}

// Save an internship
async function saveInternship(
    company,
    position,
    status = "Interested",
    job_url = "",
    deadline = "",
    notes = ""
) {
    try {
        const response = await fetch("/api/internships", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                company,
                position,
                status,
                job_url,
                deadline,
                notes
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Failed to save internship");
        }

        alert("Internship saved successfully!");

        await loadInternships();
        return true;

    } catch (error) {
        console.error("Error saving internship:", error);
        alert(error.message);
        return false;
    }
}

// Display saved internships
function renderApplications() {
    const container = document.getElementById("saved-internships");

    container.replaceChildren();

    if (savedInternships.length === 0) {
        container.textContent = "You have no saved internships yet.";
    
    }

    savedInternships.forEach(internship => {
        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.position;

        const company = document.createElement("p");
        company.className = "company";
        company.textContent = internship.company;

        
const status = document.createElement("select");

const statuses = [
    "Interested",
    "Applied",
    "Interview",
    "Offer",
    "Rejected"
];

statuses.forEach(value => {
    const option = document.createElement("option");

    option.value = value;
    option.textContent = value;
    option.selected = value === internship.status;

    status.appendChild(option);
});

status.addEventListener("change", () => {
    updateInternshipStatus(internship.id, status.value);
});


        card.append(title, company, status);

// Display the application deadline
if (internship.deadline) {
    const deadline = document.createElement("p");
    deadline.textContent = "Deadline: " + internship.deadline;
    card.appendChild(deadline);
}

// Display the job posting link
if (internship.job_url) {
    try {
        const url = new URL(internship.job_url);

        if (["http:", "https:"].includes(url.protocol)) {
            const link = document.createElement("a");
            link.href = url.href;
            link.textContent = "View Posting";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "view-button";
            card.appendChild(link);
        }
    } catch {
        console.warn("Invalid job posting URL");
    }
}

// Display notes
if (internship.notes) {
    const notes = document.createElement("p");
    notes.textContent = "Notes: " + internship.notes;
    card.appendChild(notes);
}

        container.appendChild(card);
    });
}

// Show Browse tab
function showBrowse() {
    document.getElementById("browse-internships").style.display = "";
    document.getElementById("saved-internships").style.display = "none";

    document.querySelector(".tabs h2:first-child").className = "browse";
    document.querySelector(".tabs h2:last-child").className = "myapplications";
}

// Show My Applications tab
function showApplications() {
    document.getElementById("browse-internships").style.display = "none";
    document.getElementById("saved-internships").style.display = "block";

    document.querySelector(".tabs h2:first-child").className = "myapplications";
    document.querySelector(".tabs h2:last-child").className = "browse";
}

// Update dashboard statistics
function updateStats() {
    const stats = document.querySelectorAll(".stat-number");

    stats[0].textContent = savedInternships.filter(
        internship => internship.status === "Applied"
    ).length;

    stats[1].textContent = savedInternships.filter(
        internship => internship.status === "Interview"
    ).length;

    stats[2].textContent = savedInternships.filter(
        internship => internship.status === "Offer"
    ).length;
}

// Load internships when dashboard opens
document.addEventListener("DOMContentLoaded", loadInternships);

// Update an internship's status
async function updateInternshipStatus(id, status) {
    try {
        const response = await fetch(`/api/internships/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: status
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Failed to update internship");
        }

        await loadInternships();

    } catch (error) {
        console.error("Error updating internship:", error);
        alert(error.message);
        await loadInternships();
    }
}

// Handle the Add Internship form
document.getElementById("add-internship-form")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const company = document.getElementById("company").value;
        const position = document.getElementById("position").value;
        const status = document.getElementById("status").value;
        const job_url = document.getElementById("job-url").value;
        const deadline = document.getElementById("deadline").value;
        const notes = document.getElementById("notes").value;

        const saved = await saveInternship(
            company,
            position,
            status,
            job_url,
            deadline,
            notes
        );

        if (saved) {
            this.reset();
            showApplications();
        }
    });


// Get today's date in local time
function getTodayString() {
    const now = new Date();

    return now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");
}

// Retrieve upcoming deadlines
function getUpcomingDeadlines() {
    return savedInternships
        .filter(internship =>
            internship.deadline &&
            internship.deadline >= getTodayString()
        )
        .sort((a, b) =>
            a.deadline.localeCompare(b.deadline)
        );
}

// Display upcoming deadlines
function renderUpcomingDeadlines() {
    const container = document.querySelector(".deadline-list");

    container.replaceChildren();

    const upcoming = getUpcomingDeadlines();

    if (upcoming.length === 0) {
        container.textContent = "No upcoming deadlines.";
        return;
    }

    upcoming.slice(0, 5).forEach(internship => {
        const card = document.createElement("div");
        card.className = "deadline-card";

        const date = document.createElement("h3");
        date.textContent = new Date(
            internship.deadline + "T00:00:00"
        ).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });

        const position = document.createElement("p");
        position.textContent = internship.position;

        const company = document.createElement("span");
        company.textContent = internship.company;

        card.append(date, position, company);
        container.appendChild(card);
    });
}