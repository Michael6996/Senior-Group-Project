//Javascript for show/hide Button


const toggleButton = document.querySelector(".password-toggle"); //finds button with the class
const passwordInput = document.getElementById("password");

toggleButton.addEventListener("click", function() { //what to do when someone clicks show

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
    }

});