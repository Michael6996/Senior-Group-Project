// Javascript for show/hide password button

const passwordInput = document.getElementById("password");
const toggleButton = document.querySelector(".password-toggle");

toggleButton.addEventListener("click", function() {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
    }

});