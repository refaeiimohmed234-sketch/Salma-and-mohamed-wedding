// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// RSVP Form Submission
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const attendance = document.getElementById('attendance').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link
    const subject = 'Wedding RSVP - ' + name;
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nAttendance: ${attendance}\nMessage: ${message}`;
    const mailtoLink = `mailto:salma.mohamed.wedding@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Alternative: Log to console (for demo purposes)
    console.log('RSVP Submission:', {
        name,
        email,
        phone,
        attendance,
        message
    });
    
    // Show success message
    alert('Thank you for your RSVP! We appreciate your response.');
    this.reset();
    
    // Uncomment the line below when you have an email setup
    // window.location.href = mailtoLink;
});

// Add scroll animation effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.story-card, .detail-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});