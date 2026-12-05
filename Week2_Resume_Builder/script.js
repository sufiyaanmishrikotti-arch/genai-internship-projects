// Resume Builder - Live Preview

const fields = [
    "fullName",
    "jobTitle",
    "email",
    "phone",
    "address",
    "summary",
    "education",
    "experience",
    "skills",
    "projects"
];

function updateResume() {
    fields.forEach(function(field) {
        const input = document.getElementById(field);
        const preview = document.getElementById("preview-" + field);

        if (input && preview) {
            preview.textContent = input.value || "Your " + field + " will appear here.";
        }
    });
}

// Update preview whenever information changes
fields.forEach(function(field) {
    const input = document.getElementById(field);

    if (input) {
        input.addEventListener("input", updateResume);
    }
});

// Change resume template
function changeTemplate(template) {
    const resume = document.getElementById("resume-preview");

    if (resume) {
        resume.className = "resume " + template;
    }
}

// Download resume as PDF
function downloadPDF() {
    window.print();
}

// Save resume information
function saveResume() {
    const data = {};

    fields.forEach(function(field) {
        const input = document.getElementById(field);

        if (input) {
            data[field] = input.value;
        }
    });

    localStorage.setItem("myResume", JSON.stringify(data));
    alert("Resume saved successfully!");
}

// Load saved resume
function loadResume() {
    const saved = localStorage.getItem("myResume");

    if (!saved) {
        alert("No saved resume found.");
        return;
    }

    const data = JSON.parse(saved);

    fields.forEach(function(field) {
        const input = document.getElementById(field);

        if (input && data[field] !== undefined) {
            input.value = data[field];
        }
    });

    updateResume();
    alert("Resume loaded successfully!");
}

// Export resume data as a JSON file
function exportResume() {
    const data = {};

    fields.forEach(function(field) {
        const input = document.getElementById(field);
        if (input) {
            data[field] = input.value;
        }
    });

    const file = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "my-resume-data.json";
    link.click();

    URL.revokeObjectURL(link.href);
}

// Import resume data from a JSON file
function importResume(event) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);

            fields.forEach(function(field) {
                const input = document.getElementById(field);

                if (input && typeof data[field] === "string") {
                    input.value = data[field];
                }
            });

            updateResume();
            alert("Resume imported successfully!");
        } catch (error) {
            alert("Invalid resume file.");
        }
    };

    reader.readAsText(file);
}

function moveSection(button, direction) {
    const section = button.closest(".resume-section");

    if (!section) return;

    if (direction === -1) {
        const previous = section.previousElementSibling;

        if (previous && previous.classList.contains("resume-section")) {
            section.parentNode.insertBefore(section, previous);
        }
    } else {
        const next = section.nextElementSibling;

        if (next && next.classList.contains("resume-section")) {
            section.parentNode.insertBefore(next, section);
        }
    }
}

function resetResume() {
    const confirmReset = confirm("Are you sure you want to clear your resume?");

    if (confirmReset) {
        fields.forEach(function(field) {
            document.getElementById(field).value = "";
        });

        updateResume();
        localStorage.removeItem("resumeData");

        alert("Resume has been reset!");
    }
}