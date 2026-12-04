/* PROJECT DATA */

const projects = [
    {
        title: "Blog Website",
        description:
            "A responsive Blog Website built using HTML, CSS, and vanilla JavaScript. It includes a responsive layout, dark mode, project section, and contact form.",
        imageUrl: "./images/blog.png",
        liveUrl: "https://shopflow-sooty.vercel.app/",
        codeUrl: "#"
    },

    {
        title: "E-commerce Website",
        description:
            "A responsive e-commerce website concept with a clean user interface, responsive product layout, and modern CSS design.",
        imageUrl: "./images/shop.png",
        liveUrl: "https://shopflow-sooty.vercel.app/",
        codeUrl: "#"
    },

    {
        title: "Task Management App",
        description:
            "A JavaScript task management application that allows users to add, edit, delete, and complete tasks using localStorage.",
        imageUrl: "./images/task.png",
        liveUrl: "https://taskflow-final-lemon.vercel.app/",
        codeUrl: "#"
    }
];


/* DOM ELEMENTS */

const themeToggle =
    document.querySelector("#theme-toggle");

const htmlElement =
    document.documentElement;

const projectsContainer =
    document.querySelector(".projects-container");

const contactForm =
    document.querySelector("#contact-form");

const formStatus =
    document.querySelector("#form-status");

const menuToggle =
    document.querySelector(".menu-toggle");

const navbar =
    document.querySelector("#navbar");


// RENDER PROJECTS
 

const renderProjects = () => {

    if (!projectsContainer) {
        return;
    }

    let allProjectsHTML = "";

    projects.forEach((project) => {

        allProjectsHTML += `
            <div class="project-card">

                <div class="project-image-container">
                    <img
                        src="${project.imageUrl}"
                        alt="Screenshot of ${project.title}"
                        class="project-image"
                    >
                </div>

                <div class="project-info">

                    <h3>${project.title}</h3>

                    <p>
                        ${project.description}
                    </p>

                </div>

                <div class="project-links">

                    <a
                        href="${project.liveUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Live Demo
                    </a>

                    <a
                        href="${project.codeUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Code
                    </a>

                </div>

            </div>
        `;
    });

    projectsContainer.innerHTML =
        allProjectsHTML;
};


/*MOBILE MENU */

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navbar.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    /* Close menu after clicking a link */

    const navLinks =
        navbar.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });
}


/* CONTACT FORM */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            const formData =
                new FormData(contactForm);

            const submitButton =
                contactForm.querySelector(
                    'button[type="submit"]'
                );


            formStatus.innerHTML =
                "Sending...";

            formStatus.className =
                "info";

            submitButton.disabled = true;


            try {

                const response =
                    await fetch(
                        contactForm.action,
                        {
                            method: "POST",
                            body: formData,
                            headers: {
                                Accept:
                                    "application/json"
                            }
                        }
                    );


                if (response.ok) {

                    formStatus.innerHTML =
                        "Thank you! Your message has been sent.";

                    formStatus.className =
                        "success";

                    contactForm.reset();

                } else {

                    const data =
                        await response.json();

                    if (data.errors) {

                        formStatus.innerHTML =
                            data.errors
                                .map(
                                    (error) =>
                                        error.message
                                )
                                .join(", ");

                    } else {

                        formStatus.innerHTML =
                            "Oops! Something went wrong. Please try again later.";

                    }

                    formStatus.className =
                        "error";
                }

            } catch (error) {

                formStatus.innerHTML =
                    "Oops! A network error occurred. Please check your connection and try again.";

                formStatus.className =
                    "error";

            } finally {

                submitButton.disabled =
                    false;
            }
        }
    );
}


/* DARK / LIGHT MODE */

if (themeToggle) {

    themeToggle.addEventListener(
        "change",
        () => {

            const newTheme =
                themeToggle.checked
                    ? "dark"
                    : "light";

            htmlElement.setAttribute(
                "data-theme",
                newTheme
            );

            localStorage.setItem(
                "theme",
                newTheme
            );
        }
    );
}


/* LOAD SAVED THEME */

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme) {

    htmlElement.setAttribute(
        "data-theme",
        savedTheme
    );

    if (
        savedTheme === "dark" &&
        themeToggle
    ) {
        themeToggle.checked = true;
    }
}


/* INITIALIZE */

renderProjects();