// EmailJS Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Get form values directly
            const fromNameInput = this.querySelector('input[name="from_name"]');
            const fromEmailInput = this.querySelector('input[name="from_email"]');
            const projectTypeInput = this.querySelector('input[name="project_type"]');
            const messageInput = this.querySelector('textarea[name="message"]');
            
            const fromName = fromNameInput ? fromNameInput.value.trim() : '';
            const fromEmail = fromEmailInput ? fromEmailInput.value.trim() : '';
            const projectType = projectTypeInput ? projectTypeInput.value.trim() : 'Not specified';
            const message = messageInput ? messageInput.value.trim() : '';
            
            // Validate required fields
            if (!fromName) {
                alert('Please enter your name');
                fromNameInput.focus();
                return;
            }
            
            if (!fromEmail) {
                alert('Please enter your email');
                fromEmailInput.focus();
                return;
            }
            
            if (!message) {
                alert('Please enter your message');
                messageInput.focus();
                return;
            }
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Prepare template parameters
            const templateParams = {
                from_name: fromName,
                from_email: fromEmail,
                project_type: projectType,
                message: message
            };
            
            console.log('Sending email with params:', templateParams);
            
            // Send email using EmailJS
            emailjs.send('service_k0kf08l', 'template_jaq0dqq', templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    alert('Message sent successfully! We will contact you soon.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, function(error) {
                    console.log('FAILED...', error);
                    alert('Failed to send message. Please try again or contact us directly at annawcompany@gmail.com');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        });
    }
});
