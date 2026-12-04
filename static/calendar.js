// Javascript for calendar functions
const today = new Date();

let currentMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

let deadlines = [];

// Load deadlines from saved internships
function updateCalendarDeadlines(internships) {
    deadlines = internships
        .filter(internship => internship.deadline)
        .map(internship => internship.deadline);

    updateMonth();
}

function updateMonth() {

    // Update month heading
    document.getElementById("calendar-month").textContent =
        currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    // Find the calendar grid
    const grid = document.getElementById("calendar-grid");

    // Removed the old dates, but kept the 7 weekday headings
    while (grid.children.length > 7) {
        grid.lastElementChild.remove();
    }

    // Get the selected month and year
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // Find the weekday the month starts on
    const firstDay = new Date(year, month, 1).getDay();

    // Find how many days are in the month
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Add empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("span");
        grid.appendChild(empty);
    }

      // Add dates
    for (let day = 1; day <= totalDays; day++) {

        const date = document.createElement("span");
        date.textContent = day;

        // Create the full date
        const dateString = year + "-" +
            String(month + 1).padStart(2, "0") + "-" + // makes sure month and dates have 2 dig like 2026-06-05 not 2026-6-5
            String(day).padStart(2, "0");

        // Check if this date is a in deadline array
        if (deadlines.includes(dateString)) {
            date.classList.add("deadline-date"); // adds the deadline-date class to matching dates and CSS will make purple
        }

        grid.appendChild(date);
    }

}

// button for next month
document.getElementById("next-month").addEventListener("click", function() {
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    updateMonth();
});

// button for previous month
document.getElementById("prev-month").addEventListener("click", function() {
    currentMonth.setMonth(currentMonth.getMonth() - 1);
    updateMonth();
});

updateMonth();