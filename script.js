
document.addEventListener("DOMContentLoaded", () => {
    initializePortfolio();

    const data = getPortfolioData();
    const profile = data.profile;

    // Navigation
    const header = document.getElementById("site-header");

    if (header) {
        const currentPage = location.pathname.split("/").pop() || "index.html";

        const links = [
            ["Home", "index.html"],
            ["About", "about.html"],
            ["Skills", "skills.html"],
            ["Projects", "project.html"],
            ["Resume", "resume.html"],
            ["Achievements", "achievements.html"],
            ["Contact", "contact.html"]
        ];

        header.innerHTML = `
            <nav class="navbar">
                <a class="logo" href="index.html">SANTHOSH <span>GM</span></a>
                <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation">☰</button>
                <div class="nav-links" id="nav-links">
                    ${links.map(([name, url]) => `
                        <a href="${url}" class="${currentPage === url ? "active" : ""}">${name}</a>
                    `).join("")}
                    <a href="login.html" class="admin-link">Admin Login</a>
                </div>
            </nav>
        `;

        document.getElementById("menu-toggle").addEventListener("click", () => {
            document.getElementById("nav-links").classList.toggle("show");
        });
    }

    // Footer
    const footer = document.getElementById("site-footer");

    if (footer) {
        footer.innerHTML = `
            <p>© ${new Date().getFullYear()} ${escapeHTML(profile.name)}. All Rights Reserved.</p>
            <p>Designed and developed by ${escapeHTML(profile.name)}.</p>
        `;
    }

    // Home
    setText("home-name", profile.name);
    setText("home-title", profile.title);
    setText("home-about", profile.about);

    const homePhoto = document.getElementById("home-photo");
    const photoPlaceholder = document.getElementById("photo-placeholder");

    if (homePhoto && profile.photo) {
        homePhoto.style.display = "none";
        if (photoPlaceholder) photoPlaceholder.style.display = "grid";

        const photoProbe = new Image();
        photoProbe.onload = () => {
            homePhoto.src = profile.photo;
            homePhoto.style.display = "block";
            if (photoPlaceholder) photoPlaceholder.style.display = "none";
        };
        photoProbe.onerror = () => {
            homePhoto.style.display = "none";
            if (photoPlaceholder) photoPlaceholder.style.display = "grid";
        };
        photoProbe.src = profile.photo;
    } else if (homePhoto) {
        homePhoto.style.display = "none";
        if (photoPlaceholder) photoPlaceholder.style.display = "grid";
    }

    // About page
    setText("about-description", profile.about);

    const personalDetails = document.getElementById("personal-details");
    if (personalDetails) {
        personalDetails.innerHTML = [
            ["Name", profile.name],
            ["Email", profile.email],
            ["Phone", profile.phone],
            ["Location", profile.location]
        ].map(([label, value]) => `
            <p><strong>${escapeHTML(label)}:</strong> ${escapeHTML(value)}</p>
        `).join("");
    }

    renderEducation("education-list", data.education);
    renderSkills("skills-list", data.skills);

    // Projects page
    const projectsList = document.getElementById("projects-list");

    if (projectsList) {
        projectsList.innerHTML = data.projects.length
            ? data.projects.map(project => `
                <article class="card project-card">
                    <p class="eyebrow">PROJECT</p>
                    <h2>${escapeHTML(project.title)}</h2>
                    <p>${escapeHTML(project.description)}</p>
                    <p class="technology"><strong>Technologies:</strong> ${escapeHTML(project.technologies)}</p>
                    ${safeLink(project.link)}
                </article>
            `).join("")
            : "<p>No projects added yet.</p>";
    }

    // Resume page
    setText("resume-name", profile.name);
    setText("resume-title", profile.title);
    setText("resume-about", profile.about);

    const resumeContact = document.getElementById("resume-contact");
    if (resumeContact) {
        resumeContact.innerHTML = `
            <p><strong>Email:</strong> ${escapeHTML(profile.email)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(profile.phone)}</p>
            <p><strong>Location:</strong> ${escapeHTML(profile.location)}</p>
        `;
    }

    const resumeDownload = document.getElementById("resume-download");
    if (resumeDownload) {
        resumeDownload.addEventListener("click", () => window.print());
    }

    renderEducation("resume-education", data.education);
    renderSkills("resume-skills", data.skills);

    // Skills
    renderSkills("achievement-skills", data.skills);
    renderSkills("skills-list-page", data.skills);

    // Achievements
    const achievementsList = document.getElementById("achievements-list");
    if (achievementsList) {
        achievementsList.innerHTML = data.achievements.length
            ? data.achievements.map(item => `
                <article class="card">
                    <p class="eyebrow">${escapeHTML(item.date)}</p>
                    <h2>${escapeHTML(item.title)}</h2>
                    <p>${escapeHTML(item.description)}</p>
                    ${item.link ? `<a class="text-link" href="${escapeHTML(item.link)}" target="_blank" rel="noopener">View Certificate</a>` : ""}
                </article>
            `).join("")
            : "<p>No achievements added yet. Check back soon!</p>";
    }

    // Contact details
    const contactDetails = document.getElementById("contact-details");

    if (contactDetails) {
        contactDetails.innerHTML = `
            <p><strong>Email:</strong> ${escapeHTML(profile.email)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(profile.phone)}</p>
            <p><strong>Location:</strong> ${escapeHTML(profile.location)}</p>
        `;
    }

    // Contact form: saves messages in this browser
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const form = new FormData(contactForm);
            const latestData = getPortfolioData();

            latestData.messages.unshift({
                id: Date.now(),
                name: form.get("name"),
                email: form.get("email"),
                subject: form.get("subject"),
                message: form.get("message"),
                date: new Date().toLocaleString()
            });

            savePortfolioData(latestData);
            contactForm.reset();
            setText("contact-status", "Your message has been saved in this browser.");
        });
    }
});

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value || "";
}

function renderEducation(id, education) {
    const element = document.getElementById(id);
    if (!element) return;

    element.innerHTML = education.length
        ? education.map(item => `
            <article class="card">
                <p class="eyebrow">${escapeHTML(item.year)}</p>
                <h3>${escapeHTML(item.course)}</h3>
                <p>${escapeHTML(item.institution)}</p>
                <p>${escapeHTML(item.description)}</p>
            </article>
        `).join("")
        : "<p>No education details added yet.</p>";
}

function renderSkills(id, skills) {
    const element = document.getElementById(id);
    if (!element) return;

    element.innerHTML = skills.length
        ? skills.map(skill => `<span>${escapeHTML(skill.name)}</span>`).join("")
        : "<p>No skills added yet.</p>";
}

function safeLink(url) {
    const value = String(url ?? "").trim();
    if (!value) return "";

    if (/^https?:\/\//i.test(value)) {
        try {
            const parsed = new URL(value);
            return `<a class="text-link" href="${escapeHTML(parsed.href)}" target="_blank" rel="noopener noreferrer">View Project →</a>`;
        } catch (error) {}
    }

    if (/^[a-z0-9_.\/-]+\.(zip|pdf)$/i.test(value)) {
        return `<a class="text-link" href="${escapeHTML(value)}" target="_blank" rel="noopener noreferrer" download>Download Project →</a>`;
    }

    return "";
}
