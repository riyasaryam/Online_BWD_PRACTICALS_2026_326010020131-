// Task 17: Student Eligibility Checker using JavaScript Conditional Statements & Dialog Box

function checkEligibility(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const age = Number(document.getElementById("age").value);
    const attendance = Number(document.getElementById("attendance").value);
    const marks = Number(document.getElementById("marks").value);

    // Basic range check
    if (isNaN(age) || isNaN(attendance) || isNaN(marks) || attendance < 0 || attendance > 100 || marks < 0 || marks > 100) {
        alert("Invalid Input: Attendance and Marks must be between 0 and 100.");
        return;
    }

    const reasons = [];
    if (age < 17) {
        reasons.push("Age must be at least 17 years (Entered: " + age + ")");
    }
    if (attendance < 75) {
        reasons.push("Attendance must be at least 75% (Entered: " + attendance + "%)");
    }
    if (marks < 45) {
        reasons.push("Marks must be at least 45% (Entered: " + marks + "%)");
    }

    let dialogMessage = "";
    let statusClass = "";
    let heading = "";

    // Conditional evaluation
    if (age >= 17 && attendance >= 75 && marks >= 45) {
        heading = "ELIGIBLE FOR EXAMINATION & ADMISSION";
        statusClass = "eligible";
        dialogMessage =
            "ELIGIBLE!\n\n" +
            "Student: " + name + "\n" +
            "Age: " + age + " yrs | Attendance: " + attendance + "% | Marks: " + marks + "%\n\n" +
            "Status: Congratulations! You meet all Marwadi University eligibility criteria.";
    } else if (age >= 17 && attendance >= 65 && attendance < 75 && marks >= 45) {
        heading = "CONDITIONALLY ELIGIBLE (ATTENDANCE CONDONATION REQUIRED)";
        statusClass = "conditional";
        dialogMessage =
            "PROVISIONAL / CONDITIONAL ELIGIBILITY\n\n" +
            "Student: " + name + "\n" +
            "Attendance (" + attendance + "%) is between 65% and 74%.\n" +
            "Please submit a valid medical/official leave application to FCA for approval.";
    } else {
        heading = "NOT ELIGIBLE";
        statusClass = "not-eligible";
        dialogMessage =
            "NOT ELIGIBLE!\n\n" +
            "Student: " + name + "\n" +
            "Reasons:\n- " + reasons.join("\n- ");
    }

    // Display message using JavaScript Dialog Box (alert) as requested in PDF
    alert(dialogMessage);

    // Also render clear summary on the webpage
    const output = document.getElementById("statusOutput");
    output.className = "status-box " + statusClass;
    output.innerHTML = `
        <strong>${heading}</strong><br>
        Student: <strong>${name}</strong> | Age: ${age} yrs | Attendance: ${attendance}% | Marks: ${marks}%<br>
        ${reasons.length > 0 ? "<br><strong>Criteria Not Met:</strong><ul><li>" + reasons.join("</li><li>") + "</li></ul>" : "All requirements satisfied successfully!"}
    `;
}

document.getElementById("eligibilityForm").addEventListener("submit", checkEligibility);

document.getElementById("fillEligible").addEventListener("click", function () {
    document.getElementById("studentName").value = "Riya Saryam";
    document.getElementById("age").value = 19;
    document.getElementById("attendance").value = 92;
    document.getElementById("marks").value = 89;
});

document.getElementById("fillIneligible").addEventListener("click", function () {
    document.getElementById("studentName").value = "Demo Student";
    document.getElementById("age").value = 16;
    document.getElementById("attendance").value = 60;
    document.getElementById("marks").value = 40;
});
