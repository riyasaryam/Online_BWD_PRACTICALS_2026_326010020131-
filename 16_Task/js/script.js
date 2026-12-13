// Task 16: JavaScript Program to Calculate Total, Percentage, Result & Grade
// Demonstrates: Variables, Arithmetic/Logical Operators, Conditionals & Functions

const MAX_MARKS_PER_SUBJECT = 100;
const PASSING_MARKS = 35;

/**
 * Calculates total marks from an array of subject scores.
 */
function calculateTotal(marksList) {
    let total = 0;
    for (let i = 0; i < marksList.length; i++) {
        total += marksList[i];
    }
    return total;
}

/**
 * Calculates percentage based on obtained total and maximum possible marks.
 */
function calculatePercentage(totalMarks, maxTotal) {
    return (totalMarks / maxTotal) * 100;
}

/**
 * Determines grade using conditional statements.
 */
function determineGrade(percentage, hasPassedAllSubjects) {
    if (!hasPassedAllSubjects) {
        return { grade: "F", remark: "Needs Improvement (Failed in one or more subjects)" };
    } else if (percentage >= 90) {
        return { grade: "O (Outstanding)", remark: "Distinction with Honors" };
    } else if (percentage >= 80) {
        return { grade: "A+", remark: "First Class with Distinction" };
    } else if (percentage >= 70) {
        return { grade: "A", remark: "First Class" };
    } else if (percentage >= 60) {
        return { grade: "B+", remark: "Higher Second Class" };
    } else if (percentage >= 50) {
        return { grade: "B", remark: "Second Class" };
    } else if (percentage >= 35) {
        return { grade: "C", remark: "Pass Class" };
    } else {
        return { grade: "F", remark: "Fail" };
    }
}

/**
 * Handles form submission, validates inputs, computes result, and renders output.
 */
function evaluateResult(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const subjectMarks = [
        Number(document.getElementById("sub1").value),
        Number(document.getElementById("sub2").value),
        Number(document.getElementById("sub3").value),
        Number(document.getElementById("sub4").value),
        Number(document.getElementById("sub5").value)
    ];

    // Input range validation using operators & conditionals
    for (let i = 0; i < subjectMarks.length; i++) {
        if (isNaN(subjectMarks[i]) || subjectMarks[i] < 0 || subjectMarks[i] > MAX_MARKS_PER_SUBJECT) {
            alert("Please enter valid marks between 0 and 100 for all subjects.");
            return;
        }
    }

    const maxTotal = subjectMarks.length * MAX_MARKS_PER_SUBJECT;
    const totalObtained = calculateTotal(subjectMarks);
    const percentage = calculatePercentage(totalObtained, maxTotal);

    // Check if passed every individual subject (>= 35)
    let passedAll = true;
    for (let i = 0; i < subjectMarks.length; i++) {
        if (subjectMarks[i] < PASSING_MARKS) {
            passedAll = false;
            break;
        }
    }

    const resultStatus = passedAll && percentage >= 35 ? "PASS" : "FAIL";
    const gradeInfo = determineGrade(percentage, passedAll);

    const resultBox = document.getElementById("resultBox");
    const resultContent = document.getElementById("resultContent");

    resultContent.innerHTML = `
        <p><strong>Student Name:</strong> ${studentName}</p>
        <div class="stats-grid">
            <div class="stat-tile">
                <div class="label">Total Marks</div>
                <div class="value">${totalObtained} / ${maxTotal}</div>
            </div>
            <div class="stat-tile">
                <div class="label">Percentage</div>
                <div class="value">${percentage.toFixed(2)}%</div>
            </div>
            <div class="stat-tile">
                <div class="label">Result</div>
                <div class="value">${resultStatus}</div>
            </div>
            <div class="stat-tile">
                <div class="label">Grade</div>
                <div class="value">${gradeInfo.grade}</div>
            </div>
        </div>
        <div class="${resultStatus === "PASS" ? "status-pass" : "status-fail"}">
            ${resultStatus === "PASS" ? "Congratulations!" : "Result Notice:"} ${gradeInfo.remark}
        </div>
    `;

    resultBox.classList.remove("hidden");
}

function loadSampleMarks() {
    document.getElementById("studentName").value = "Riya Saryam";
    document.getElementById("sub1").value = 86;
    document.getElementById("sub2").value = 84;
    document.getElementById("sub3").value = 91;
    document.getElementById("sub4").value = 95;
    document.getElementById("sub5").value = 89;
}

document.getElementById("marksForm").addEventListener("submit", evaluateResult);
document.getElementById("sampleBtn").addEventListener("click", loadSampleMarks);
document.getElementById("resetBtn").addEventListener("click", function () {
    document.getElementById("resultBox").classList.add("hidden");
});
