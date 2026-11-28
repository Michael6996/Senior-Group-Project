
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

    } catch (error) {
        console.error("Error loading internships:", error);
    }
}

// Save an internship
async function saveInternship(company, position) {
    try {
        const response = await fetch("/api/internships", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                company: company,
                position: position,
                status: "Interested"
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Failed to save internship");
        }

        alert("Internship saved successfully!");

        await loadInternships();

    } catch (error) {
        console.error("Error saving internship:", error);
        alert(error.message);
    }
}

// Display saved internships
function renderApplications() {
    const container = document.getElementById("saved-internships");

    container.replaceChildren();

    if (savedInternships.length === 0) {
        container.textContent = "You have no saved internships yet.";
        return;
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
        container.appendChild(card);
    });
}

// Show Browse tab
function showBrowse() {
    document.getElementById("browse-internships").style.display = "";
    document.getElementById("saved-internships").style.display = "none";
}

// Show My Applications tab
function showApplications() {
    document.getElementById("browse-internships").style.display = "none";
    document.getElementById("saved-internships").style.display = "block";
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
