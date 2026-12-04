
const clearAlertsButton = document.getElementById("clear-alerts");
const alertsList = document.getElementById("alerts-list");

const dismissedAlerts = new Set();

// Generate reminders for upcoming deadlines
function renderDeadlineAlerts() {
    alertsList.replaceChildren();

    const today = new Date(getTodayString() + "T00:00:00");

    const upcoming = getUpcomingDeadlines().filter(internship => {
        const deadline = new Date(
            internship.deadline + "T00:00:00"
        );

        const daysRemaining = Math.round(
            (deadline - today) / (1000 * 60 * 60 * 24)
        );

        return daysRemaining >= 0 &&
            daysRemaining <= 7 &&
            !dismissedAlerts.has(internship.id);
    });

    upcoming.forEach(internship => {
        const alert = document.createElement("p");

        alert.textContent =
            "Reminder: " + internship.position +
            " at " + internship.company +
            " is due on " + internship.deadline + ".";

        alertsList.appendChild(alert);
    });

    if (upcoming.length === 0) {
        alertsList.textContent = "No new alerts.";
    }

    clearAlertsButton.style.display =
        upcoming.length > 0 ? "" : "none";
}

// Clear current alerts
clearAlertsButton.addEventListener("click", function() {
    getUpcomingDeadlines().forEach(internship => {
        dismissedAlerts.add(internship.id);
    });

    renderDeadlineAlerts();
});
