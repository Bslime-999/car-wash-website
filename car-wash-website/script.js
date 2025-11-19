// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Service booking buttons
document.querySelectorAll('.service-btn').forEach(button => {
    button.addEventListener('click', function() {
        const service = this.getAttribute('data-service');
        const serviceSelect = document.getElementById('service');
        serviceSelect.value = service;
        
        // Scroll to contact form
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Highlight the form briefly
        const form = document.getElementById('contact-form');
        form.style.boxShadow = '0 0 20px rgba(52, 152, 219, 0.5)';
        setTimeout(() => {
            form.style.boxShadow = '';
        }, 2000);
    });
});

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const appointmentDate = document.getElementById('appointment-date').value;
    const message = document.getElementById('message').value;
    
    // Basic validation
    if (!name || !email) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Service selection validation
    if (!service) {
        alert('Please select a service.');
        return;
    }
    
    // Appointment date validation (if provided)
    if (appointmentDate) {
        const selectedDate = new Date(appointmentDate);
        const now = new Date();
        if (selectedDate <= now) {
            alert('Please select a future date and time for your appointment.');
            return;
        }
    }
    
    // Simulate form submission (in a real app, this would send to a server)
    let confirmationMessage = `Thank you, ${name}! Your booking request has been received.`;
    if (appointmentDate) {
        confirmationMessage += ` We'll confirm your appointment for ${new Date(appointmentDate).toLocaleString()}.`;
    } else {
        confirmationMessage += ` We'll contact you soon at ${email} to schedule your service.`;
    }
    
    alert(confirmationMessage);
    
    // Reset form
    this.reset();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Animate services on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.service').forEach(service => {
        service.style.opacity = '0';
        service.style.transform = 'translateY(20px)';
        service.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(service);
    });
});
