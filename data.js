
const DEFAULT_PORTFOLIO = {
    profile: {
        name: "SANTHOSH GM",
        title: "Computer Science Engineering Student",
        email: "santhugmkoppa@gmail.com",
        phone: "8073972698",
        location: "Karnataka, India",
        about: "I am a 3rd-year Computer Science Engineering student at Rajeev Institute of Technology. I am interested in programming, web development and emerging technologies. I enjoy learning new skills and building useful projects.",
        photo: "profile.jpg",
        resume: "files/resume.pdf"
    },

    education: [
        {
            id: 1,
            course: "Bachelor of Engineering - Computer Science",
            institution: "RAJEEV INSTITUTE OF TECHNOLOGY",
            year: "3rd Year",
            description: "Currently pursuing engineering."
        },
        {
            id: 2,
            course: "PUC",
            institution: "SDM",
            year: "2023–2024",
            description: "Pre-University Education."
        },
        {
            id: 3,
            course: "SSLC",
            institution: "MDRS HAKKALI",
            year: "2021–2022",
            description: "Secondary School Education."
        }
    ],

    skills: [
        { id: 1, name: "Python" },
        { id: 2, name: "HTML" },
        { id: 3, name: "CSS" },
        { id: 4, name: "Java" },
        { id: 5, name: "C Programming" }
    ],

    projects: [],

    achievements: [],

    messages: []
};

function getPortfolioData() {
    try {
        const saved = localStorage.getItem("santhoshPortfolio");
        if (!saved) return structuredClone(DEFAULT_PORTFOLIO);

        const data = JSON.parse(saved);
        let updated = false;
        const clearSavedProjects = !localStorage.getItem("santhoshProjectsCleared");
        if (clearSavedProjects) {
            data.projects = [];
            updated = true;
        } else {
            data.projects = data.projects || [];
        }
        if (data.profile && (!data.profile.photo || data.profile.photo === "images/profile.jpg")) {
            data.profile.photo = DEFAULT_PORTFOLIO.profile.photo;
            updated = true;
        }
        if (updated) {
            savePortfolioData(data);
        }
        if (clearSavedProjects) {
            localStorage.setItem("santhoshProjectsCleared", "true");
        }
        return data;
    } catch (error) {
        console.error("Could not read portfolio data:", error);
        return structuredClone(DEFAULT_PORTFOLIO);
    }
}

function savePortfolioData(data) {
    localStorage.setItem("santhoshPortfolio", JSON.stringify(data));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function initializePortfolio() {
    if (!localStorage.getItem("santhoshPortfolio")) {
        savePortfolioData(structuredClone(DEFAULT_PORTFOLIO));
    }
}
