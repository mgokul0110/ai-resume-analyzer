// Role-based required skills

const roleSkills = {

    frontend: [
        "html",
        "css",
        "javascript",
        "react",
        "git"
    ],

    backend: [
        "node",
        "mongodb",
        "mysql",
        "api",
        "git"
    ],

    fullstack: [
        "html",
        "css",
        "javascript",
        "react",
        "node",
        "mongodb",
        "mysql",
        "git"
    ]
};


// Main function to analyze uploaded PDF

async function analyzeResume() {

    // Get file input element
    const fileInput =
    document.getElementById("resumeInput");

    // Check if user uploaded a file
    if (fileInput.files.length === 0) {

        alert("Please upload a PDF resume.");

        return;
    }

    // Store uploaded file
    const file = fileInput.files[0];

    // Create file reader object
    const reader = new FileReader();

    // Trigger when file is loaded
    reader.onload = async function () {

        // Convert file into typed array
        const typedArray =
        new Uint8Array(this.result);

        // Load PDF document
        const pdf =
        await pdfjsLib
        .getDocument(typedArray)
        .promise;

        let text = "";

        // Loop through all PDF pages
        for (let i = 1; i <= pdf.numPages; i++) {

            // Get current page
            const page =
            await pdf.getPage(i);

            // Extract page text content
            const content =
            await page.getTextContent();

            // Convert content into string array
            const strings =
            content.items.map(item => item.str);

            // Combine extracted strings
            text += strings.join(" ");
        }

        // Convert extracted text to lowercase
        text = text.toLowerCase();

        // Analyze skills and score
        analyzeText(text);

        // Perform ATS checks
        atsChecks(text);
    };

    // Read uploaded PDF file
    reader.readAsArrayBuffer(file);
}


// Analyze resume skills and score

function analyzeText(text) {

    // Get selected role from dropdown
    const selectedRole =
    document.getElementById("roleSelect").value;

    // Get required skills based on role
    const requiredSkills =
    roleSkills[selectedRole];

    // Arrays to store detected/missing skills
    let detectedSkills = [];
    let missingSkills = [];

    // Check every required skill
    requiredSkills.forEach(skill => {

        // Skill detected
        if (text.includes(skill)) {

            detectedSkills.push(skill);

        } else {

            // Skill missing
            missingSkills.push(skill);
        }
    });

    // Calculate resume score
    let score = Math.floor(

        (detectedSkills.length /
        requiredSkills.length) * 100
    );

    // Update score text
    document.getElementById("score").innerText =
    score;

    // Update animated circle
    updateCircle(score);

    // Display detected skills
    displayList(
        "skillsList",
        detectedSkills
    );

    // Display missing skills
    displayList(
        "missingList",
        missingSkills
    );

    // Generate improvement suggestions
    generateSuggestions(missingSkills);
}


// Display items dynamically in UI list

function displayList(elementId, items) {

    // Get list element
    const list =
    document.getElementById(elementId);

    // Clear previous list
    list.innerHTML = "";

    // Add each item into list
    items.forEach(item => {

        const li =
        document.createElement("li");

        li.textContent = item;

        list.appendChild(li);
    });
}


// Generate suggestions based on skills

function generateSuggestions(missingSkills) {

    let suggestions = [];

    // React suggestion
    if (missingSkills.includes("react")) {

        suggestions.push(
            "Consider learning React for frontend development."
        );
    }

    // Git suggestion
    if (missingSkills.includes("git")) {

        suggestions.push(
            "Add Git/GitHub experience to your resume."
        );
    }

    // Node.js suggestion
    if (missingSkills.includes("node")) {

        suggestions.push(
            "Learning Node.js can strengthen backend skills."
        );
    }

    // Display suggestions
    displayList(
        "suggestionsList",
        suggestions
    );
}


// ATS-style resume checks

function atsChecks(text) {

    let atsResults = [];

    // Email detection

    if (text.includes("@")) {

        atsResults.push(
            "✅ Email detected"
        );

    } else {

        atsResults.push(
            "❌ Email missing"
        );
    }


    // Phone number detection

    const phoneRegex = /\d{10}/;

    if (phoneRegex.test(text)) {

        atsResults.push(
            "✅ Phone number detected"
        );

    } else {

        atsResults.push(
            "❌ Phone number missing"
        );
    }


    // LinkedIn detection

    if (text.includes("linkedin")) {

        atsResults.push(
            "✅ LinkedIn profile detected"
        );

    } else {

        atsResults.push(
            "❌ Add LinkedIn profile"
        );
    }


    
    // GitHub detection

    if (text.includes("github")) {

        atsResults.push(
            "✅ GitHub profile detected"
        );

    } else {

        atsResults.push(
            "❌ Add GitHub profile"
        );
    }


    
    // Resume length check

    if (text.length > 1000) {

        atsResults.push(
            "✅ Resume content looks detailed"
        );

    } else {

        atsResults.push(
            "⚠ Resume content seems too short"
        );
    }


    
    // Important section validation

    const sections = [
        "skills",
        "project",
        "education"
    ];

    sections.forEach(section => {

        if (text.includes(section)) {

            atsResults.push(
                `✅ ${section} section found`
            );

        } else {

            atsResults.push(
                `❌ Missing ${section} section`
            );
        }
    });

    // Display ATS results
    displayList(
        "atsList",
        atsResults
    );
}


// Update circular score meter

function updateCircle(score) {

    // Get circular score element
    const circle =
    document.querySelector(".circle");

    // Convert score into degrees
    const degree =
    (score / 100) * 360;

    // Update circular gradient
    circle.style.background =

    `conic-gradient(
        #22c55e ${degree}deg,
        #334155 ${degree}deg
    )`;
}