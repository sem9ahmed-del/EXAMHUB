// SUPABASE CONNECTION

const SUPABASE_URL = "https://asahkvittgmdxkhojhxq.supabase.co/rest/v1/";
const FUNCTION_URL = "https://asahkvittgmdxkhojhxq.supabase.co/functions/v1/smooth-worker";

const SUPABASE_KEY = "sb_publishable_VT4-0YE83s9p5_qzRHuz2A_-Dn7ORiP";
// EXAMHUB - Examination Archive

const grades = {
    9: [
        "Afaan Oromoo - First Language",
        "Afaan Oromoo - Second Language",
        "English",
        "Amharic - First Language",
        "Amharic - Second Language",
        "Geography", "Civics", "History", "Economics",
        "Mathematics", "Biology", "Physics", "HPE",
        "Chemistry", "IT"
    ],
    10: [
        "Afaan Oromoo - First Language",
        "Afaan Oromoo - Second Language",
        "English",
        "Amharic - First Language",
        "Amharic - Second Language",
        "Geography", "Civics", "History", "Economics",
        "Mathematics", "Biology", "Physics", "HPE",
        "Chemistry", "IT"
    ],
    11: [
        "English", "Amharic - First Language",
        "Afaan Oromoo - First Language",
        "Mathematics", "Chemistry", "Physics",
        "Biology", "IT", "Web", "Agriculture"
    ],
    12: [
        "English", "Amharic - First Language",
        "Afaan Oromoo - First Language",
        "Mathematics", "Chemistry", "Physics",
        "Biology", "IT", "Web", "Agriculture"
    ]
};

const years = ["2017 E.C.", "2018 E.C.", "2019 E.C."];

const assessments = [
    "Worksheet", "Test", "Mid Exam", "Final Exam"
];

const selectedGrade = document.getElementById("selected-grade");
const gradeMessage = document.getElementById("grade-message");
const subjectList = document.getElementById("subject-list");

const archive = document.createElement("div");
archive.id = "archive";
subjectList.insertAdjacentElement("afterend", archive);

// Called by the grade buttons already in index.html
function selectGrade(grade) {
    selectedGrade.textContent = `Grade ${grade} Subjects`;
    gradeMessage.textContent = "Choose a subject to explore its examination papers.";

    subjectList.innerHTML = "";
    archive.innerHTML = "";

    grades[grade].forEach(subject => {
        const button = document.createElement("button");
        button.className = "subject-button";
        button.textContent = subject;

        button.addEventListener("click", () => {
            showYears(grade, subject);
        });

        subjectList.appendChild(button);
    });

    document.getElementById("subjects").scrollIntoView({
        behavior: "smooth"
    });
}

function showYears(grade, subject) {
    archive.innerHTML = `
        <h2>${subject}</h2>
        <p>Grade ${grade} — Select Academic Year</p>
    `;

    const grid = document.createElement("div");
    grid.className = "archive-grid";

    years.forEach(year => {
        const button = document.createElement("button");
        button.className = "archive-button";
        button.textContent = year;

        button.addEventListener("click", () => {
            showAssessments(grade, subject, year);
        });

        grid.appendChild(button);
    });

    archive.appendChild(grid);
    archive.scrollIntoView({ behavior: "smooth" });
}

function showAssessments(grade, subject, year) {
    archive.innerHTML = `
        <h2>${subject}</h2>
        <p>Grade ${grade} — ${year}</p>
        <h3>Select Assessment Type</h3>
    `;

    const grid = document.createElement("div");
    grid.className = "archive-grid";

    const available = [...assessments];

    if (Number(grade) === 12) {
        available.push("Mock Exam");
    }

    available.forEach(type => {
        const button = document.createElement("button");
        button.className = "archive-button";
        button.textContent = type;

        button.addEventListener("click", () => {
            showPaperMessage(grade, subject, year, type);
        });

        grid.appendChild(button);
    });

    archive.appendChild(grid);
    archive.scrollIntoView({ behavior: "smooth" });
}

function showPaperMessage(grade, subject, year, type) {
    archive.innerHTML = `
        <div class="empty-archive">
            <h2>${type}</h2>
            <p>Grade ${grade} — ${subject}</p>
            <p>${year}</p>
            <h3>No paper available yet.</h3>
            <p>We're still collecting examination papers.</p>
            <button class="archive-button" id="back-button">
                Back to Academic Years
            </button>
        </div>
    `;

    document.getElementById("back-button").addEventListener("click", () => {
        showYears(grade, subject);
    });
}

const SUPABASE_URL = "https://asahkvittgmdxkhojhxq.supabase.co/rest/v1/";

const FUNCTION_URL = "https://asahkvittgmdxkhojhxq.supabase.co/functions/v1/smooth-worker";

// EXAMHUB ACCESS CODE VERIFICATION
const verifyButton = document.getElementById("verifyCode");

if (verifyButton) {
  verifyButton.addEventListener("click", async () => {
    const codeInput = document.getElementById("accessCode");
    const message = document.getElementById("accessMessage");

    const code = codeInput.value.trim();

    if (!code) {
      message.textContent = "Please enter your access code.";
      return;
    }

    verifyButton.disabled = true;
    message.textContent = "Verifying access code...";

    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ code })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Verification failed.");
      }

      if (result.valid === true) {
        message.textContent = "Access granted! Welcome to EXAMHUB.";
      } else {
        message.textContent = result.message || "Invalid access code.";
      }

    } catch (error) {
      console.error("Access verification error:", error);
      message.textContent = error.message || "Server error. Try again.";
    } finally {
      verifyButton.disabled = false;
    }
  });
}
