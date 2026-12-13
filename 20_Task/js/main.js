// Task 20: Shared JavaScript for Multi-Page Portfolio & College Website

document.addEventListener("DOMContentLoaded", function () {
    // 1. Update Footer Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Time-Based Dynamic Greeting on Home Page
    const greetingEl = document.getElementById("dynamicGreeting");
    if (greetingEl) {
        const hour = new Date().getHours();
        let greeting = "Welcome to My Portfolio!";
        if (hour < 12) greeting = "Good Morning! Welcome to My Portfolio";
        else if (hour < 17) greeting = "Good Afternoon! Welcome to My Portfolio";
        else greeting = "Good Evening! Welcome to My Portfolio";
        greetingEl.textContent = greeting;
    }

    // 3. Interactive Project Category Filter (projects.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    if (filterButtons.length > 0) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const selected = btn.dataset.filter;

                filterButtons.forEach(function (b) {
                    b.classList.remove("btn-primary", "active");
                    b.classList.add("btn-outline-primary");
                });
                btn.classList.remove("btn-outline-primary");
                btn.classList.add("btn-primary", "active");

                projectItems.forEach(function (item) {
                    if (selected === "all" || item.dataset.category === selected) {
                        item.classList.remove("d-none");
                    } else {
                        item.classList.add("d-none");
                    }
                });
            });
        });
    }

    // 4. Contact Form Validation (contact.html)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("cName").value.trim();
            const email = document.getElementById("cEmail").value.trim();
            const message = document.getElementById("cMessage").value.trim();
            const feedback = document.getElementById("contactFeedback");

            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

            feedback.classList.remove("d-none", "alert-danger", "alert-success");
            if (name.length < 2 || !emailOk || message.length < 5) {
                feedback.classList.add("alert-danger");
                feedback.textContent = "Please provide a valid name, email address, and message (at least 5 characters).";
            } else {
                feedback.classList.add("alert-success");
                feedback.textContent = "Thank you, " + name + "! Your message has been recorded. I will get back to you at " + email + ".";
                contactForm.reset();
            }
        });
    }
});
