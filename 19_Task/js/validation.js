// Task 19: Student Registration Form Validation using JS Functions & Events

function setFeedback(inputEl, msgEl, isValid, message) {
    if (inputEl) {
        inputEl.classList.remove("valid-input", "invalid-input");
        inputEl.classList.add(isValid ? "valid-input" : "invalid-input");
    }
    msgEl.textContent = message;
    msgEl.className = "msg " + (isValid ? "success" : "error");
    return isValid;
}

function validateName() {
    const input = document.getElementById("fullName");
    const msg = document.getElementById("fullNameMsg");
    const value = input.value.trim();
    const nameRegex = /^[A-Za-z\s]{3,50}$/;

    if (value === "") {
        return setFeedback(input, msg, false, "Full name is required.");
    }
    if (!nameRegex.test(value)) {
        return setFeedback(input, msg, false, "Use at least 3 alphabetic characters (letters and spaces only).");
    }
    return setFeedback(input, msg, true, "Valid name.");
}

function validateEmail() {
    const input = document.getElementById("email");
    const msg = document.getElementById("emailMsg");
    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (value === "") {
        return setFeedback(input, msg, false, "Email address is required.");
    }
    if (!emailRegex.test(value)) {
        return setFeedback(input, msg, false, "Please enter a valid email address (e.g., name@domain.com).");
    }
    return setFeedback(input, msg, true, "Valid email format.");
}

function validatePassword() {
    const input = document.getElementById("password");
    const msg = document.getElementById("passwordMsg");
    const bar = document.getElementById("strengthFill");
    const value = input.value;

    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const widths = ["0%", "20%", "40%", "60%", "80%", "100%"];
    const colors = ["#e2e8f0", "#dc2626", "#f97316", "#eab308", "#22c55e", "#15803d"];
    bar.style.width = widths[score];
    bar.style.backgroundColor = colors[score];

    if (value.length < 8) {
        return setFeedback(input, msg, false, "Password must be at least 8 characters long.");
    }
    if (score < 4) {
        return setFeedback(input, msg, false, "Include uppercase, lowercase, a number, and a special character.");
    }
    return setFeedback(input, msg, true, "Strong password!");
}

function validateConfirmPassword() {
    const pass = document.getElementById("password").value;
    const input = document.getElementById("confirmPassword");
    const msg = document.getElementById("confirmPasswordMsg");

    if (input.value === "") {
        return setFeedback(input, msg, false, "Please confirm your password.");
    }
    if (input.value !== pass) {
        return setFeedback(input, msg, false, "Passwords do not match.");
    }
    return setFeedback(input, msg, true, "Passwords match.");
}

function validatePhone() {
    const input = document.getElementById("phone");
    const msg = document.getElementById("phoneMsg");
    const value = input.value.trim();

    if (!/^[6-9]\d{9}$/.test(value)) {
        return setFeedback(input, msg, false, "Enter a valid 10-digit Indian mobile number starting with 6-9.");
    }
    return setFeedback(input, msg, true, "Valid mobile number.");
}

function validateDob() {
    const input = document.getElementById("dob");
    const msg = document.getElementById("dobMsg");
    if (!input.value) {
        return setFeedback(input, msg, false, "Please select your date of birth.");
    }
    const birthDate = new Date(input.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    if (age < 16 || age > 80) {
        return setFeedback(input, msg, false, "Applicant age must be between 16 and 80 years.");
    }
    return setFeedback(input, msg, true, "Age verified (" + age + " years).");
}

function validateGender() {
    const selected = document.querySelector('input[name="gender"]:checked');
    const msg = document.getElementById("genderMsg");
    if (!selected) {
        return setFeedback(null, msg, false, "Please select a gender option.");
    }
    return setFeedback(null, msg, true, "Selected: " + selected.value);
}

function validateCourse() {
    const input = document.getElementById("course");
    const msg = document.getElementById("courseMsg");
    if (input.value === "") {
        return setFeedback(input, msg, false, "Please choose a course.");
    }
    return setFeedback(input, msg, true, "Course selected.");
}

function validateAddress() {
    const input = document.getElementById("address");
    const msg = document.getElementById("addressMsg");
    if (input.value.trim().length < 10) {
        return setFeedback(input, msg, false, "Please enter a complete address (at least 10 characters).");
    }
    return setFeedback(input, msg, true, "Valid address.");
}

function validateTerms() {
    const checkbox = document.getElementById("terms");
    const msg = document.getElementById("termsMsg");
    if (!checkbox.checked) {
        return setFeedback(null, msg, false, "You must agree to the terms before registering.");
    }
    return setFeedback(null, msg, true, "Terms accepted.");
}

// Attach Real-Time Validation Events
document.getElementById("fullName").addEventListener("input", validateName);
document.getElementById("email").addEventListener("input", validateEmail);
document.getElementById("password").addEventListener("input", function () {
    validatePassword();
    if (document.getElementById("confirmPassword").value !== "") {
        validateConfirmPassword();
    }
});
document.getElementById("confirmPassword").addEventListener("input", validateConfirmPassword);
document.getElementById("phone").addEventListener("input", validatePhone);
document.getElementById("dob").addEventListener("change", validateDob);
document.getElementById("course").addEventListener("change", validateCourse);
document.getElementById("address").addEventListener("input", validateAddress);
document.getElementById("terms").addEventListener("change", validateTerms);

document.querySelectorAll('input[name="gender"]').forEach(function (radio) {
    radio.addEventListener("change", validateGender);
});

// Form Submit Event Handler
document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const checks = [
        validateName(),
        validateEmail(),
        validatePassword(),
        validateConfirmPassword(),
        validatePhone(),
        validateDob(),
        validateGender(),
        validateCourse(),
        validateAddress(),
        validateTerms()
    ];

    const allValid = checks.every(Boolean);
    const banner = document.getElementById("successBanner");

    if (allValid) {
        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const course = document.getElementById("course").value;
        const gender = document.querySelector('input[name="gender"]:checked').value;

        banner.classList.remove("hidden");
        banner.innerHTML = `
            <strong>Registration Successful!</strong><br>
            Welcome, <strong>${name}</strong> (${gender})!<br>
            Your registration for <strong>${course}</strong> at Marwadi University has been validated and recorded.<br>
            Confirmation email sent to: <code>${email}</code>.
        `;
    } else {
        banner.classList.add("hidden");
    }
});

// Reset Event Handler
document.getElementById("resetBtn").addEventListener("click", function () {
    document.querySelectorAll(".msg").forEach(function (el) {
        el.textContent = "";
        el.className = "msg";
    });
    document.querySelectorAll(".valid-input, .invalid-input").forEach(function (el) {
        el.classList.remove("valid-input", "invalid-input");
    });
    document.getElementById("strengthFill").style.width = "0%";
    document.getElementById("successBanner").classList.add("hidden");
});
