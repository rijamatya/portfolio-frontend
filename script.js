/**
 * Rij Amatya Portfolio Logic
 */

// --- 1. MOTION WELCOME & PRELOADER ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader-wrapper');
    const mainContent = document.body;

    // We wait for the loading bar animation to finish (approx 2.5s)
    setTimeout(() => {
        // Slide the loader up
        loader.classList.add('loader-finished');
        
        // Make main content visible with a drift-up effect
        mainContent.classList.add('content-visible');
        
        // Start the typing effect once the hero section is revealed
        setTimeout(typeEffect, 600);
    }, 2800); // 2.8 seconds total for the intro motion
});

// --- 2. TYPING EFFECT ---
const typingElement = document.querySelector('.typing');
const roleText = "AI/ML Enthusiast";
let charIndex = 0;

function typeEffect() {
    if (charIndex < roleText.length) {
        typingElement.textContent += roleText.charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100); // Speed of typing
    }
}

// --- 3. ACTIVE NAVIGATION HIGHLIGHTER ---
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-item");

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                // Check if the link href matches the section ID
                if (link.getAttribute('href').substring(1) === entry.target.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.4 }); // Trigger when 40% of section is visible

sections.forEach(section => scrollObserver.observe(section));

// --- 4. FORM SUBMISSION (CONNECTS TO JAVA BACKEND) ---
const contactForm = document.querySelector('.contact-form-card');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop page refresh

        // 1. Collect the data from your inputs
        // Make sure your HTML inputs have these exact placeholder names or change them here
        const formData = {
            name: contactForm.querySelector('input[type="text"]').value,
            email: contactForm.querySelector('input[type="email"]').value,
            message: contactForm.querySelector('textarea').value
        };

        console.log("Attempting to send to Java:", formData);

        try {
            // 2. Send the data to your IntelliJ server
            const response = await fetch('https://portfolio-backend-3-fgdn.onrender.com/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            // 3. Handle the response
            if (response.ok) {
                const result = await response.text();
                alert("Success: " + result); 
                contactForm.reset();
            } else {
                alert("Server error: " + response.status);
            }
        } catch (error) {
            console.error("Connection Error:", error);
            alert("Could not connect to the Java backend. Is IntelliJ running?");
        }
    });
}