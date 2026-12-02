
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// ANIMATED SKILL BARS

const skillSection = document.querySelector("#skills");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const progressBars = document.querySelectorAll(".progress");

            progressBars.forEach(bar => {
                bar.style.width = bar.getAttribute("data-width");
            });

            skillObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.3
});

if (skillSection) {
    skillObserver.observe(skillSection);
}
