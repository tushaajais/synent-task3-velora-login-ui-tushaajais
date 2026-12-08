const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

// Show / Hide Password
togglePassword.addEventListener("click", function () {
    const hidden = passwordInput.type === "password";

    passwordInput.type = hidden ? "text" : "password";
    togglePassword.textContent = hidden ? "Hide" : "Show";
});

// Login Validation
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }

    message.style.color = "#52734d";
    message.textContent = "Login successful! Welcome to VELORA.";
});

// Forgot Password
document.getElementById("forgotPassword").addEventListener("click", function (event) {
    event.preventDefault();

    message.style.color = "#b18a52";
    message.textContent = "Password recovery will be available soon.";
});

// Create Account
document.getElementById("createAccount").addEventListener("click", function (event) {
    event.preventDefault();

    message.style.color = "#b18a52";
    message.textContent = "Account registration will be available soon.";
});