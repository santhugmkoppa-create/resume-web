
document.addEventListener("DOMContentLoaded", () => {
    initializePortfolio();

    // Demo login
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", event => {
            event.preventDefault();

            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const error = document.getElementById("login-error");

            if (username === "admin" && password === "admin123") {
                sessionStorage.setItem("portfolioAdmin", "true");
                location.href = "dashboard.html";
            } else {
                error.textContent = "Incorrect username or password.";
            }
        });
    }

    // Dashboard protection (demo only)
    if (!document.getElementById("profile-form")) return;

    if (sessionStorage.getItem("portfolioAdmin") !== "true") {
        location.href = "login.html";
        return;
    }

    const status = document.getElementById("dashboard-status");

    function showStatus(message) {
        status.textContent = message;
    }

    function renderDashboard() {
        const data = getPortfolioData();

        document.getElementById("profile-name").value = data.profile.name;
        document.getElementById("profile-title").value = data.profile.title;
        document.getElementById("profile-email").value = data.profile.email;
        document.getElementById("profile-phone").value = data.profile.phone;
        document.getElementById("profile-location").value = data.profile.location;
        document.getElementById("profile-about").value = data.profile.about;
        document.getElementById("profile-photo").value = data.profile.photo;
        document.getElementById("profile-resume").value = data.profile.resume;

        document.getElementById("education-count").textContent = data.education.length;
        document.getElementById("skill-count").textContent = data.skills.length;
        document.getElementById("project-count").textContent = data.projects.length;
        document.getElementById("achievement-count").textContent = data.achievements.length;

        renderAdminList("admin-education-list", data.education, "education");
        renderAdminList("admin-skill-list", data.skills, "skills");
        renderAdminList("admin-project-list", data.projects, "projects");
        renderAdminList("admin-achievement-list", data.achievements, "achievements");
        renderMessages(data.messages);
    }

    // Save profile
    document.getElementById("profile-form").addEventListener("submit", event => {
        event.preventDefault();

        const data = getPortfolioData();

        data.profile = {
            name: document.getElementById("profile-name").value.trim(),
            title: document.getElementById("profile-title").value.trim(),
            email: document.getElementById("profile-email").value.trim(),
            phone: document.getElementById("profile-phone").value.trim(),
            location: document.getElementById("profile-location").value.trim(),
            about: document.getElementById("profile-about").value.trim(),
            photo: document.getElementById("profile-photo").value.trim(),
            resume: document.getElementById("profile-resume").value.trim()
        };

        savePortfolioData(data);
        showStatus("Personal information saved successfully!");
    });

    // Add education
    document.getElementById("education-form").addEventListener("submit", event => {
        event.preventDefault();

        const data = getPortfolioData();

        data.education.push({
            id: Date.now(),
            course: document.getElementById("education-course").value.trim(),
            institution: document.getElementById("education-institution").value.trim(),
            year: document.getElementById("education-year").value.trim(),
            description: document.getElementById("education-description").value.trim()
        });

        savePortfolioData(data);
        event.target.reset();
        renderDashboard();
        showStatus("Education added successfully!");
    });

    // Add skill
    document.getElementById("skill-form").addEventListener("submit", event => {
        event.preventDefault();

        const data = getPortfolioData();
        const name = document.getElementById("skill-name").value.trim();

        if (name) {
            data.skills.push({ id: Date.now(), name });
            savePortfolioData(data);
            event.target.reset();
            renderDashboard();
            showStatus("Skill added successfully!");
        }
    });

    // Add project
    document.getElementById("project-form").addEventListener("submit", event => {
        event.preventDefault();

        const data = getPortfolioData();
        const link = document.getElementById("project-link").value.trim();

        if (link && !isValidWebURL(link)) {
            showStatus("Please enter a valid HTTP or HTTPS project URL.");
            return;
        }

        data.projects.push({
            id: Date.now(),
            title: document.getElementById("project-title").value.trim(),
            description: document.getElementById("project-description").value.trim(),
            technologies: document.getElementById("project-technologies").value.trim(),
            link
        });

        savePortfolioData(data);
        event.target.reset();
        renderDashboard();
        showStatus("Project added successfully!");
    });

    // Add achievement
    document.getElementById("achievement-form").addEventListener("submit", event => {
        event.preventDefault();

        const data = getPortfolioData();

        data.achievements.push({
            id: Date.now(),
            title: document.getElementById("achievement-title").value.trim(),
            description: document.getElementById("achievement-description").value.trim(),
            date: document.getElementById("achievement-date").value.trim()
        });

        savePortfolioData(data);
        event.target.reset();
        renderDashboard();
        showStatus("Achievement added successfully!");
    });

    // Delete records
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-delete]");
        if (!button) return;

        const category = button.dataset.category;
        const id = Number(button.dataset.delete);

        if (!confirm("Are you sure you want to delete this item?")) return;

        const data = getPortfolioData();

        if (category === "education" || category === "skills" ||
            category === "projects" || category === "achievements") {
            data[category] = data[category].filter(item => item.id !== id);
        } else if (category === "messages") {
            data.messages = data.messages.filter(item => item.id !== id);
        }

        savePortfolioData(data);
        renderDashboard();
        showStatus("Item deleted successfully!");
    });

    // Logout
    document.getElementById("logout-btn").addEventListener("click", () => {
        sessionStorage.removeItem("portfolioAdmin");
        location.href = "login.html";
    });

    renderDashboard();
});

function renderAdminList(elementId, items, category) {
    const container = document.getElementById(elementId);

    if (!items.length) {
        container.innerHTML = "<p>No records added yet.</p>";
        return;
    }

    container.innerHTML = items.map(item => {
        const title = item.name || item.title || item.course || "Item";
        const subtitle = item.institution || item.technologies || item.year || "";

        return `
            <div class="admin-item">
                <div>
                    <strong>${escapeHTML(title)}</strong>
                    <p>${escapeHTML(subtitle)}</p>
                </div>
                <button class="delete-btn" type="button"
                    data-category="${category}"
                    data-delete="${item.id}">Delete</button>
            </div>
        `;
    }).join("");
}

function renderMessages(messages) {
    const container = document.getElementById("admin-message-list");

    if (!messages.length) {
        container.innerHTML = "<p>No messages received yet.</p>";
        return;
    }

    container.innerHTML = messages.map(message => `
        <div class="admin-item message-item">
            <div>
                <strong>${escapeHTML(message.subject)}</strong>
                <p>From: ${escapeHTML(message.name)} (${escapeHTML(message.email)})</p>
                <p>${escapeHTML(message.message)}</p>
                <small>${escapeHTML(message.date)}</small>
            </div>
            <button class="delete-btn" type="button"
                data-category="messages"
                data-delete="${message.id}">Delete</button>
        </div>
    `).join("");
}

function isValidWebURL(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}
