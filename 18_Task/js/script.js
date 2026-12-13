// Task 18: Interactive Subject Explorer using JavaScript Arrays, Functions & Events

// JavaScript Array storing Online BCA Semester 1 subjects at Marwadi University
const subjects = [
    {
        id: 0,
        code: "05BC3104",
        name: "Basics of Web Development (BWD)",
        credits: 4,
        category: "Core Theory + Practical",
        semester: "Semester 1 (Online BCA)",
        overview: "Introduces modern web design and front-end engineering using semantic HTML5, CSS3 styling, Bootstrap responsive layouts, JavaScript interactivity, and website publishing.",
        topics: [
            "HTML5 Semantic Tags, Lists, Tables, Forms, Media, Canvas, SVG & Geolocation",
            "CSS3 Box Model, Selectors, Gradients, Transitions, Animations & Pseudo-classes",
            "Responsive Web Design using Bootstrap 5 Grid & Cards",
            "JavaScript Variables, Functions, Arrays, Events & Client-Side Form Validation",
            "Website Deployment & Web Hosting Essentials"
        ],
        outcome: "Students can independently design, validate, and publish responsive multi-page websites."
    },
    {
        id: 1,
        code: "05BC3103",
        name: "Programming Practices - 1 (Basics of C)",
        credits: 4,
        category: "Core Theory + Lab",
        semester: "Semester 1 (Online BCA)",
        overview: "Builds strong algorithmic and problem-solving foundations using the C programming language, covering structured programming and memory fundamentals.",
        topics: [
            "Algorithms, Flowcharts, Data Types, Variables & Operators",
            "Control Flow: if-else, switch-case, for/while/do-while Loops",
            "Functions, Recursion, Arrays & String Manipulation",
            "Pointers, Structures, Unions & File Handling Basics"
        ],
        outcome: "Students write clean, modular, and efficient C programs for computational problems."
    },
    {
        id: 2,
        code: "05BC3102",
        name: "Architectural Organization of Computers",
        credits: 4,
        category: "Core Theory + Practical",
        semester: "Semester 1 (Online BCA)",
        overview: "Explores how digital computers operate under the hood—from binary arithmetic and logic gates to CPU instruction execution and memory hierarchy.",
        topics: [
            "Number Systems (Binary, Octal, Hexadecimal) & Complements",
            "Boolean Algebra, Logic Gates & K-Map Simplification",
            "Combinational & Sequential Circuits (Adders, Multiplexers, Flip-Flops)",
            "CPU Architecture, Registers, Cache & RAM Hierarchy"
        ],
        outcome: "Students understand digital hardware design and low-level system architecture."
    },
    {
        id: 3,
        code: "05BC3101",
        name: "Mathematics - 1",
        credits: 4,
        category: "Foundation Theory + Tutorial",
        semester: "Semester 1 (Online BCA)",
        overview: "Provides essential discrete and applied mathematical concepts required for programming logic, data structures, and computer graphics.",
        topics: [
            "Set Theory, Relations, Functions & Mathematical Logic",
            "Matrices, Determinants & Solving Linear Equations",
            "Permutations, Combinations & Basic Probability",
            "Limits, Continuity & Introductory Calculus"
        ],
        outcome: "Students apply mathematical reasoning to software algorithms and computing models."
    },
    {
        id: 4,
        code: "05BC3105",
        name: "Environmental Science",
        credits: 2,
        category: "Ability Enhancement Course",
        semester: "Semester 1 (Online BCA)",
        overview: "Develops environmental literacy and sustainability awareness, including responsible e-waste disposal and green computing practices in the IT industry.",
        topics: [
            "Ecosystems, Biodiversity & Natural Resource Conservation",
            "Air, Water & Electronic Waste (E-Waste) Management",
            "Climate Change, Renewable Energy & Green IT Practices",
            "Environmental Policies & Community Sustainability Case Studies"
        ],
        outcome: "Students adopt socially responsible and sustainable engineering habits."
    }
];

let selectedSubjectId = subjects[0].id;

/**
 * Displays full subject information in the detail panel.
 */
function displaySubjectDetails(subjectId) {
    const subject = subjects.find(function (item) {
        return item.id === Number(subjectId);
    });
    if (!subject) return;

    selectedSubjectId = subject.id;

    // Sync dropdown value
    document.getElementById("subjectSelect").value = String(subject.id);

    // Highlight active item in sidebar list
    const listItems = document.querySelectorAll(".subject-item");
    listItems.forEach(function (li) {
        if (Number(li.dataset.id) === subject.id) {
            li.classList.add("active");
        } else {
            li.classList.remove("active");
        }
    });

    const topicsMarkup = subject.topics
        .map(function (topic) {
            return "<li>" + topic + "</li>";
        })
        .join("");

    document.getElementById("subjectDetails").innerHTML = `
        <div class="details-header">
            <span class="subject-code">${subject.code}</span>
            <h2>${subject.name}</h2>
            <div class="meta-chips">
                <span class="chip">Credits: ${subject.credits}</span>
                <span class="chip">${subject.category}</span>
                <span class="chip">${subject.semester}</span>
            </div>
        </div>
        <div class="details-block">
            <h3>Course Overview</h3>
            <p>${subject.overview}</p>
        </div>
        <div class="details-block">
            <h3>Key Syllabus Topics</h3>
            <ul class="topic-list">${topicsMarkup}</ul>
        </div>
        <div class="details-block">
            <h3>Learning Outcome</h3>
            <p>${subject.outcome}</p>
        </div>
    `;
}

/**
 * Renders the sidebar list of subjects (optionally filtered by search text).
 */
function renderSubjectList(filteredArray) {
    const listEl = document.getElementById("subjectList");
    listEl.innerHTML = "";

    if (filteredArray.length === 0) {
        listEl.innerHTML = "<li>No matching subjects found.</li>";
        return;
    }

    filteredArray.forEach(function (sub) {
        const li = document.createElement("li");
        li.className = "subject-item" + (sub.id === selectedSubjectId ? " active" : "");
        li.dataset.id = sub.id;
        li.tabIndex = 0;
        li.innerHTML = `
            <span class="subject-code">${sub.code}</span>
            <div><strong>${sub.name}</strong></div>
        `;

        // Click event
        li.addEventListener("click", function () {
            displaySubjectDetails(sub.id);
        });

        // Keyboard Enter/Space event for accessibility
        li.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                displaySubjectDetails(sub.id);
            }
        });

        listEl.appendChild(li);
    });
}

/**
 * Populates the dropdown select control from the subjects array.
 */
function populateDropdown() {
    const selectEl = document.getElementById("subjectSelect");
    subjects.forEach(function (sub) {
        const option = document.createElement("option");
        option.value = sub.id;
        option.textContent = sub.code + " — " + sub.name;
        selectEl.appendChild(option);
    });
}

/**
 * Filters subjects array dynamically on user search input.
 */
function filterSubjects(query) {
    const keyword = query.trim().toLowerCase();
    const filtered = subjects.filter(function (sub) {
        return (
            sub.name.toLowerCase().includes(keyword) ||
            sub.code.toLowerCase().includes(keyword) ||
            sub.overview.toLowerCase().includes(keyword) ||
            sub.topics.join(" ").toLowerCase().includes(keyword)
        );
    });
    renderSubjectList(filtered);
}

// Initialize UI & Register Event Listeners
populateDropdown();
renderSubjectList(subjects);
displaySubjectDetails(subjects[0].id);

document.getElementById("subjectSelect").addEventListener("change", function (event) {
    displaySubjectDetails(event.target.value);
});

document.getElementById("searchInput").addEventListener("input", function (event) {
    filterSubjects(event.target.value);
});
