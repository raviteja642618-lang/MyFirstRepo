document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('togglePasswordBtn');
    const messageBox = document.getElementById('messageBox');

    // Password Visibility Toggle Element Event
    toggleIcon.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleIcon.classList.remove('fa-eye-slash');
            toggleIcon.classList.add('fa-eye');
        } else {
            passwordInput.type = 'password';
            toggleIcon.classList.remove('fa-eye');
            toggleIcon.classList.add('fa-eye-slash');
        }
    });

    // Login Validation Event Setup
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        const usernameValue = document.getElementById('username').value.trim();
        const passwordValue = passwordInput.value;

        // Set Hardcoded Admin Credentials
        const validAdmin = "admin";
        const validPassword = "Raviteja@car";

        if (usernameValue === validAdmin && passwordValue === validPassword) {
            // Handle Success Process
            messageBox.className = "message-box success";
            messageBox.innerText = "Login Successful! Redirecting...";
            messageBox.style.display = "block";
            
            setTimeout(() => {
                alert("Welcome back, Raviteja!");
            }, 800);
        } else {
            // Handle Error Process
            messageBox.className = "message-box error";
            messageBox.innerText = "Invalid credentials. Please try again.";
            messageBox.style.display = "block";
        }
    });
});
