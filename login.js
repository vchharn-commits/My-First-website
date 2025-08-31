// Reset error states
usernameInput.style.borderColor = '#ddd';
passwordInput.style.borderColor = '#ddd';

// Validate fields
if (!username || !password) {
    showError("Please fill in all fields");
    if (!username) usernameInput.style.borderColor = '#ff4757';
    if (!password) passwordInput.style.borderColor = '#ff4757';
    return;
}

// Check credentials (demo only - real app would use server-side auth)
if (username === validCredentials.username && password === validCredentials.password) {
    // Successful login
    errorBox.style.display = 'none';
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    loginBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Redirect to dashboard (replace with your actual redirect)
        window.location.href = 'dashboard.html';
    }, 1500);
} else {
    // Failed login
    failedAttempts++;

    if (failedAttempts >= maxAttempts) {
        // Disable login after max attempts
        showError("Too many failed attempts. Please try again later.");
        loginBtn.disabled = true;
        loginBtn.style.opacity = '0.7';
        loginBtn.style.cursor = 'not-allowed';
        
        // Enable after 5 minutes
        setTimeout(() => {
            loginBtn.disabled = false;
            loginBtn.style.opacity = '1';
            loginBtn.style.cursor = 'pointer';
            failedAttempts = 0;
            errorBox.style.display = 'none';
        }, 300000); // 5 minutes
    }
}  // Added missing closing brace