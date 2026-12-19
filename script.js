const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "🔄";
    } else {
        themeToggle.textContent = "🔄";
    }
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});

const sections = document.querySelectorAll("main section");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            const skillBar = entry.target;
            const targetWidth = skillBar.getAttribute("data-width");

            skillBar.style.width = targetWidth;

            observer.unobserve(skillBar);
        }
    });
}, {
    threshold: 0.4
});

skillFills.forEach(function (skill) {
    skillObserver.observe(skill);
}); 

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();
    const fields = [
        nameInput,
        emailInput,
        subjectInput,
        messageInput
    ];

     fields.forEach(function (field) {
        field.classList.remove("invalid");
    });

    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    let errorMessage = "";

    if (!name || !email || !subject || !message) {
        errorMessage = "Please complete all fields before submitting.";
    }
    if (!errorMessage && !emailPattern.test(email)) {
        errorMessage = "Please enter a valid email address.";
        emailInput.classList.add("invalid");
    }
    if (errorMessage) {
        formFeedback.textContent = errorMessage;
        formFeedback.classList.add("error");

        fields.forEach(function (field) {
            if (!field.value.trim()) {
                field.classList.add("invalid");
            }
        });

        return;
    }

    formFeedback.textContent =
        "🍌 Banana-na! Thank you, " + name +
        "! Your message passed the form validation.";

    formFeedback.classList.add("success");

    // Clear the form fields
    contactForm.reset();

    fields.forEach(function (field) {
        field.classList.remove("invalid");
    });
});

const formFields = [
    nameInput,
    emailInput,
    subjectInput,
    messageInput
];

formFields.forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("invalid");
    });
});

const unfinishedProjectLinks = document.querySelectorAll(
    '.project-link[data-project]'
);

unfinishedProjectLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const projectName = link.getAttribute("data-project");

        alert(
            projectName +
            " details will be added soon. Thank you for visiting!"
        );
    });
});




