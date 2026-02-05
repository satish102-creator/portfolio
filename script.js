/* --- SMOOTH SCROLLING --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* --- FORM SUBMISSION WITH AUTO-REPLY --- */
const form = document.querySelector('form');
const submitBtn = document.querySelector('.submit-btn');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop page reload
        
        // 1. Show Loading State
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        
        const formData = new FormData(form);

        // 2. Send Data to FormSubmit.co
        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.success === "false") {
                // Error
                alert("Something went wrong. Please check your email address in the code.");
                submitBtn.innerHTML = originalBtnText;
            } else {
                // Success
                alert("Message Sent! Please check your inbox for a confirmation.");
                submitBtn.innerHTML = 'Sent! <i class="fas fa-check"></i>';
                submitBtn.style.background = '#10b981'; // Green
                form.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.style.background = '';
                }, 3000);
            }
        })
        .catch(error => {
            console.log(error);
            alert("Network Error. Please check your internet.");
            submitBtn.innerHTML = originalBtnText;
        });
    });
}