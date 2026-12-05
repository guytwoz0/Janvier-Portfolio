
/* =========================================
   JANVIER ISAAC - MECHATRONICS PORTFOLIO
========================================= */

// ==========================================
// 1. EDIT YOUR SKILLS HERE
// ==========================================

const skills = [
    {
        number: "01",
        name: "Problem Solving",
        description: "Developing the ability to understand challenges and find practical solutions."
    },
    {
        number: "02",
        name: "Critical Thinking",
        description: "Learning to analyze situations and make thoughtful decisions."
    },
    {
        number: "03",
        name: "Creativity",
        description: "Exploring ideas and finding different ways to approach problems."
    },
    {
        number: "04",
        name: "Teamwork",
        description: "Learning and working together with other people."
    },
    {
        number: "05",
        name: "Technology",
        description: "Building knowledge about modern technology and engineering."
    },
    {
        number: "06",
        name: "Continuous Learning",
        description: "Always seeking opportunities to improve my knowledge and abilities."
    }
];


// ==========================================
// 2. ADD YOUR PROJECTS HERE
// ==========================================

const projects = [
    {
        number: "PROJECT / 001",
        title: "My First Project",
        description: "Add a description of your first school project, activity, or personal creation here.",
        status: "ADD YOUR PROJECT"
    },
    {
        number: "PROJECT / 002",
        title: "Engineering Activity",
        description: "Describe an engineering activity, experiment, or practical task you have completed.",
        status: "ADD YOUR PROJECT"
    },
    {
        number: "PROJECT / 003",
        title: "Personal Creation",
        description: "Showcase something you designed, built, programmed, or developed.",
        status: "ADD YOUR PROJECT"
    },
    {
        number: "PROJECT / 004",
        title: "Future Project",
        description: "Use this space for a future project you want to accomplish.",
        status: "COMING SOON"
    }
];


// ==========================================
// 3. DISPLAY SKILLS
// ==========================================

const skillsContainer = document.getElementById("skillsContainer");

if (skillsContainer) {
    skillsContainer.innerHTML = skills.map(skill => `
        <article class="skill-card reveal visible">
            <span class="skill-index">${skill.number} / CAPABILITY</span>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
        </article>
    `).join("");
}


// ==========================================
// 4. DISPLAY PROJECTS
// ==========================================

const projectsContainer = document.getElementById("projectsContainer");

if (projectsContainer) {
    projectsContainer.innerHTML = projects.map(project => `
        <article class="project-card reveal visible">
            <div class="project-top">
                <span>${project.number}</span>
                <span>↗</span>
            </div>

            <h3>${project.title}</h3>
            <p>${project.description}</p>

            <span class="project-status">${project.status}</span>
        </article>
    `).join("");
}


// ==========================================
// 5. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });
}


// ==========================================
// 6. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ==========================================
// 7. ACTIVE NAVIGATION LINK
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navigationLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                    }

                });

            }

        });

    }, {
        threshold: 0.35
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


// ==========================================
// 8. CURSOR GLOW EFFECT
// ==========================================

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", event => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    });

} else if (cursorGlow) {

    cursorGlow.style.display = "none";

}


// ==========================================
// 9. AUTOMATIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
