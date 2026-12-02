const clearAlertsButton = document.getElementById("clear-alerts");
const alertsList = document.getElementById("alerts-list");

clearAlertsButton.addEventListener("click", function() {

    alertsList.innerHTML = "<p>No new alerts.</p>"; //replaces notif. with a paragraph no new alerts

    clearAlertsButton.style.display = "none"; //hides clear all button after all notif. been cleared

});