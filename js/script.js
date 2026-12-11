document.addEventListener("DOMContentLoaded", () => {
    const heroContent = document.querySelector(".hero-content");
    const heroImageWrapper = document.querySelector(".hero-image-wrapper");
    const heroImg = document.querySelector(".hero-img");
    const heroSection = document.querySelector(".hero");

    // Trigger smooth entrance animations
    requestAnimationFrame(() => {
        if (heroContent) heroContent.classList.add("visible");
        if (heroImageWrapper) heroImageWrapper.classList.add("visible");
    });

    // Subtle interactive parallax movement on desktop mouse move
    if (heroSection && heroImg) {
        heroSection.addEventListener("mousemove", (e) => {
            if (window.innerWidth <= 900) return;

            const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 40;

            heroImg.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
        });

        heroSection.addEventListener("mouseleave", () => {
            heroImg.style.transform = "translate(0px, 0px)";
        });
    }
});
// navigatiuon bar
document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link, .nav-cta");
    const header = document.querySelector(".navbar-header");

    // Toggle Mobile Menu
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // Close Mobile Menu & Set Active Link on Click
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");

            if (link.classList.contains("nav-link")) {
                navLinks.forEach((item) => item.classList.remove("active"));
                link.classList.add("active");
            }
        });
    });

    // Add Darker Shadow on Scroll
    window.addEventListener("scroll", () => {
        if (!header) return;
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
});
// Footer section
document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    const backToTopBtn = document.getElementById("back-to-top");

    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
// About section
document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector(".about-section");
    const revealElements = document.querySelectorAll(".about-section .reveal");
    const statNumbers = document.querySelectorAll(".stat-number");
    let statsAnimated = false;

    const animateStats = () => {
        statNumbers.forEach((stat) => {
            const target = +stat.getAttribute("data-target");
            const duration = 1200;
            const stepTime = Math.max(Math.floor(duration / target), 20);
            let current = 0;

            const timer = setInterval(() => {
                current += 1;
                stat.textContent = current;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    };

    if (aboutSection) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealElements.forEach((el) => el.classList.add("active"));
                        if (!statsAnimated) {
                            animateStats();
                            statsAnimated = true;
                        }
                    }
                });
            },
            { threshold: 0.25 }
        );

        observer.observe(aboutSection);
    }
});
