const reminderCheckbox = document.getElementById("deadline-notifications");
const reminderAlerts = document.getElementById("alerts-list");
const reminderMessage = document.getElementById("reminders-disabled");
const reminderClearButton = document.getElementById("clear-alerts");


const savedSetting = localStorage.getItem("deadlineReminders");// Load the saved setting

if (savedSetting !== null) {
    reminderCheckbox.checked = savedSetting === "true";
}

function updateReminders() { // Update which alerts are visible
    const enabled = reminderCheckbox.checked;

    reminderAlerts.hidden = !enabled;
    reminderMessage.hidden = enabled;
    reminderClearButton.hidden = !enabled;
}


reminderCheckbox.addEventListener("change", function() { // Run when the checkbox changes

    localStorage.setItem( //browser remembers setting after page reloads
        "deadlineReminders",
        reminderCheckbox.checked
    );

    updateReminders();
});

updateReminders(); // Apply the setting when the page loads