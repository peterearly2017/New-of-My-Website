// Mobile Navigation Toggle (future enhancement)

document.addEventListener("DOMContentLoaded", function () {
    console.log("GodenableMent Computer Services Website Loaded");

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    const body = document.body;

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            body.classList.toggle("nav-open", isOpen);
        });

        document.querySelectorAll(".main-nav a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                body.classList.remove("nav-open");
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    document.querySelectorAll("form").forEach(function (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const button = form.querySelector("button");
            if (button) {
                const originalText = button.textContent;
                const isAuthForm = form.classList.contains("auth-form");

                button.textContent = isAuthForm ? "Logging in..." : "Submitted";
                button.disabled = true;

                setTimeout(function () {
                    button.textContent = isAuthForm ? "Login Successful" : originalText;
                    button.disabled = false;

                    if (!isAuthForm) {
                        form.reset();
                    }
                }, 1800);
            }
        });
    });
});