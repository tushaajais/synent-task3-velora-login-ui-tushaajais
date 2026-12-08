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
    const email = emailInput.value.trim();

    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    message.style.color = "#b23b3b";
    message.textContent = "Please enter a valid email address.";
    return;
}

    const loginButton = loginForm.querySelector('button[type="submit"]');

loginButton.disabled = true;
loginButton.textContent = "Logging in...";

setTimeout(function () {
    message.style.color = "#52734d";
    message.textContent = "Demo login successful! Real authentication requires a backend.";

    loginButton.disabled = false;
    loginButton.textContent = "Login";
}, 1000);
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

// Clear old messages when the user edits the form
emailInput.addEventListener("input", function () {
    message.textContent = "";
});

passwordInput.addEventListener("input", function () {
    message.textContent = "";
});