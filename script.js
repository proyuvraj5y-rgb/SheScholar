function showForm() {
    document.getElementById("eligibility")
        .scrollIntoView({ behavior: "smooth" });
}


// Scholarship database
const scholarships = [

    {
        name: "AICTE Pragati Scholarship",
        education: "btech",
        income: "low",
        minMarks: 60,
        categories: ["General", "OBC", "SC", "ST"],
        amount: "Up to ₹50,000"
    },

    {
        name: "Post-Matric Scholarship",
        education: "btech",
        income: "low",
        minMarks: 50,
        categories: ["OBC", "SC", "ST"],
        amount: "Based on eligibility"
    },

    {
        name: "Women Education Support Scholarship",
        education: "btech",
        income: "medium",
        minMarks: 70,
        categories: ["General", "OBC", "SC", "ST"],
        amount: "Up to ₹30,000"
    },

    {
        name: "Merit Scholarship for Girls",
        education: "btech",
        income: "high",
        minMarks: 80,
        categories: ["General", "OBC", "SC", "ST"],
        amount: "Up to ₹25,000"
    }

];


function recommend() {

    let education =
        document.getElementById("education").value;

    let income =
        document.getElementById("income").value;

    let category =
        document.getElementById("category").value;

    let marks =
        Number(document.getElementById("marks").value);
        // Update dashboard information

document.getElementById("dashboardMarks").innerText =
    marks + "%";

document.getElementById("dashboardIncome").innerText =
    income === "low"
        ? "Below ₹2.5 Lakh"
        : income === "medium"
        ? "₹2.5 - ₹5 Lakh"
        : "Above ₹5 Lakh";

    let results =
        document.getElementById("results");


    // Check percentage
    if (marks === 0 || marks < 0 || marks > 100) {

        results.innerHTML =
            "<p>Please enter a valid percentage between 0 and 100.</p>";

        return;
    }


    let matchedScholarships = [];
// Update scholarship count

document.getElementById("scholarshipCount").innerText =
    matchedScholarships.length + " Matches";

    // Check every scholarship
    scholarships.forEach(function(scholarship) {

        let score = 0;


        // Education match
        if (scholarship.education === education) {
            score += 30;
        }


        // Income match
        if (scholarship.income === income) {
            score += 25;
        }


        // Category match
        if (scholarship.categories.includes(category)) {
            score += 20;
        }


        // Academic performance
        if (marks >= scholarship.minMarks) {
            score += 25;
        }


        // Only show scholarships with reasonable match
        if (score >= 50) {

            matchedScholarships.push({

                ...scholarship,

                score: score

            });

        }

    });


    // Sort by highest match
    matchedScholarships.sort(function(a, b) {

        return b.score - a.score;

    });


    // No result
    if (matchedScholarships.length === 0) {

        results.innerHTML = `
            <div class="card">

                <h3>No Matching Scholarship</h3>

                <p>
                    We could not find a suitable scholarship
                    based on the entered information.
                </p>

            </div>
        `;

        return;
    }


    // Display recommendations
    results.innerHTML = "";


matchedScholarships.forEach(function(scholarship) {
    

    let reasons = [];

    if (scholarship.education === education) {
        reasons.push("✓ Education level matches");
    }

    if (scholarship.income === income) {
        reasons.push("✓ Income criteria matches");
    }

    if (scholarship.categories.includes(category)) {
        reasons.push("✓ Category is eligible");
    }

    if (marks >= scholarship.minMarks) {
        reasons.push("✓ Academic score meets requirement");
    }


    results.innerHTML += `

        <div class="card">

            <h3>${scholarship.name}</h3>

            <div class="match-score">
                ${scholarship.score}% Match
            </div>

            <p>
                <b>Minimum Marks:</b>
                ${scholarship.minMarks}%
            </p>

            <p>
                <b>Scholarship Amount:</b>
                ${scholarship.amount}
            </p>

            <p>
                <b>Why recommended?</b>
            </p>

            <ul class="reason-list">

                ${reasons.map(function(reason) {
                    return `<li>${reason}</li>`;
                }).join("")}

            </ul>

            <p class="recommended">
                ● Recommended for your profile
            </p>

            <button onclick="viewDetails('${scholarship.name}')">
                View Details
            </button>

        </div>

    `;


});


    // Scroll to recommendations
    document.getElementById("recommendations")
        .scrollIntoView({ behavior: "smooth" });

}


function viewDetails(name) {

    let details =
        document.getElementById("scholarshipDetails");

    let information = {

        "AICTE Pragati Scholarship": {

            provider: "AICTE",

            eligibility:
                "Girl students pursuing technical education.",

            income:
                "Family income should satisfy the applicable scholarship criteria.",

            benefit:
                "Financial assistance for technical education.",

            deadline:
                "Check the current official notification.",

            documents: [
                "Aadhaar Card",
                "Academic Marksheet",
                "Income Certificate",
                "Bank Account Details",
                "College ID"
            ]

        },


        "Post-Matric Scholarship": {

            provider:
                "Government Scholarship Scheme",

            eligibility:
                "Eligible students pursuing post-matriculation education.",

            income:
                "Income limit depends on the applicable category and scheme.",

            benefit:
                "Financial support for education.",

            deadline:
                "Check the current official notification.",

            documents: [
                "Aadhaar Card",
                "Caste Certificate",
                "Income Certificate",
                "Academic Marksheet",
                "Bank Details"
            ]

        },


        "Women Education Support Scholarship": {

            provider:
                "Scholarship Support Program",

            eligibility:
                "Female students meeting academic and financial criteria.",

            income:
                "Applicable income criteria must be satisfied.",

            benefit:
                "Financial assistance for higher education.",

            deadline:
                "Check the current official notification.",

            documents: [
                "Identity Proof",
                "Academic Records",
                "Income Certificate",
                "College ID"
            ]

        },


        "Merit Scholarship for Girls": {

            provider:
                "Merit-Based Program",

            eligibility:
                "Female students with strong academic performance.",

            income:
                "Depends on the scholarship scheme.",

            benefit:
                "Merit-based financial support.",

            deadline:
                "Check the current official notification.",

            documents: [
                "Academic Marksheet",
                "Identity Proof",
                "College ID",
                "Bank Details"
            ]

        }

    };


    let scholarship = information[name];


    if (!scholarship) {

        details.innerHTML = `
            <h3>${name}</h3>
            <p>Detailed information will be added.</p>
        `;

        return;
    }


    details.innerHTML = `

        <h3>${name}</h3>

        <p>
            <b>🏢 Provider:</b>
            ${scholarship.provider}
        </p>

        <p>
            <b>📌 Eligibility:</b>
            ${scholarship.eligibility}
        </p>

        <p>
            <b>💰 Income Requirement:</b>
            ${scholarship.income}
        </p>

        <p>
            <b>🎁 Benefits:</b>
            ${scholarship.benefit}
        </p>

        <p>
            <b>📅 Application Deadline:</b>
            ${scholarship.deadline}
        </p>

        <h4>📄 Required Documents</h4>

        <ul class="document-list">

            ${scholarship.documents.map(function(document) {

                return `<li>✓ ${document}</li>`;

            }).join("")}

        </ul>

        <h4>📝 Application Process</h4>

        <ol class="application-steps">

            <li>Check your eligibility.</li>

            <li>Prepare the required documents.</li>

            <li>Visit the official scholarship portal.</li>

            <li>Complete the application form.</li>

            <li>Submit the application before the deadline.</li>

        </ol>

        <button
            class="apply-button"
            onclick="showApplicationMessage()">

            Apply / Visit Official Portal

        </button>

    `;


    document.getElementById("details")
        .scrollIntoView({
            behavior: "smooth"
        });

}
function showApplicationMessage() {

    alert(
        "Please use the official scholarship portal to submit your application. " +
        "Always verify the latest eligibility criteria and deadline before applying."
    );

}
function showRecommendations() {

    document.getElementById("recommendations")
        .scrollIntoView({ behavior: "smooth" });


}
function loginStudent() {

    let name =
        document.getElementById("studentName").value;

    let email =
        document.getElementById("studentEmail").value;

    let password =
        document.getElementById("studentPassword").value;

    let message =
        document.getElementById("loginMessage");


    if (name === "" || email === "" || password === "") {

        message.innerText =
            "Please fill all the fields.";

        message.style.color = "red";

        return;
    }


    // Display student name on dashboard

    document.querySelector(".dashboard-welcome")
        .innerText = "Welcome, " + name + "! 👋";


    message.innerText =
        "Login successful!";

    message.style.color = "green";


    // Move to dashboard

    setTimeout(function() {

        document.getElementById("dashboard")
            .scrollIntoView({
                behavior: "smooth"
            });

    }, 700);

}