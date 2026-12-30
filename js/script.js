// ==========================================
// STUART PERSONAL WEBSITE - MASTER JAVASCRIPT
// FINAL VERSION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🔵 STUART HQ SYSTEM INITIALIZING...");


    // ==========================================
    // WELCOME / ENTER SCREEN
    // ==========================================

    const welcomeScreen = document.querySelector(".welcome-screen");
    const enterButton = document.querySelector("#enter-site");

    if (welcomeScreen && enterButton) {

        // Prevent scrolling while welcome screen is active
        document.body.style.overflow = "hidden";

        enterButton.addEventListener("click", () => {

            console.log("🚀 ENTERING STUART HQ...");

            // Add launch effect
            enterButton.classList.add("launching");

            setTimeout(() => {

                welcomeScreen.classList.add("hidden");

                // Restore scrolling
                document.body.style.overflow = "";

                // Start at Home
                const homeSection = document.querySelector("#home");

                if (homeSection) {
                    homeSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

                // Set initial room
                document.body.classList.remove(
                    "room-home",
                    "room-about",
                    "room-projects",
                    "room-contact"
                );

                document.body.classList.add("room-home");

                console.log("🟢 STUART HQ ONLINE");

            }, 450);
        });
    }


    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if (menuButton && nav) {

        menuButton.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("active");

            menuButton.classList.toggle("active", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

        });


        document.querySelectorAll("nav a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("active");

                menuButton.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });
    }


    // ==========================================
    // SMOOTH SCROLLING
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // ==========================================
    // SCROLL REVEAL SYSTEM
    // ==========================================

    const revealElements = document.querySelectorAll(
        ".section, .project-card, .about-panel, .contact-card, .mission-control, .profile-hud, .system-status"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        revealObserver.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("show");

        });

    }


    // ==========================================
    // ACTIVE NAVIGATION
    // ==========================================

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 180;
            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    // ==========================================
    // BACK TO TOP
    // ==========================================

    const topButton =
        document.querySelector(".back-to-top");

    if (topButton) {

        function updateBackToTop() {

            if (window.scrollY > 500) {

                topButton.classList.add("visible");

            } else {

                topButton.classList.remove("visible");

            }

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );


        topButton.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });


        updateBackToTop();
    }


    // ==========================================
    // CURRENT YEAR
    // ==========================================

    const yearElement =
        document.querySelector("#year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    // ==========================================
    // HQ DIGITAL CLOCK
    // ==========================================

    const clockElement =
        document.querySelector("#hq-clock");

    function updateHQClock() {

        if (!clockElement) {
            return;
        }

        const now = new Date();

        const hours =
            String(now.getHours()).padStart(2, "0");

        const minutes =
            String(now.getMinutes()).padStart(2, "0");

        const seconds =
            String(now.getSeconds()).padStart(2, "0");

        clockElement.textContent =
            `${hours}:${minutes}:${seconds}`;

    }

    updateHQClock();

    setInterval(updateHQClock, 1000);


    // ==========================================
    // PROJECT CARD INTERACTION
    // ==========================================

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("mission-hover");

        });


        card.addEventListener("mouseleave", () => {

            card.classList.remove("mission-hover");

        });


        card.style.setProperty(
            "--card-index",
            index
        );

    });


    // ==========================================
    // PROFILE HUD STATUS
    // ==========================================

    const profileStatus =
        document.querySelector(
            ".profile-hud-header strong"
        );

    if (profileStatus) {

        profileStatus.textContent = "ACTIVE";

    }


    // ==========================================
    // SYSTEM ONLINE STATUS
    // ==========================================

    const statusItems =
        document.querySelectorAll(".status-item");

    statusItems.forEach(item => {

        item.addEventListener("mouseenter", () => {

            item.classList.add("status-focus");

        });


        item.addEventListener("mouseleave", () => {

            item.classList.remove("status-focus");

        });

    });


    // ==========================================
    // MISSION CONTROL INTERACTION
    // ==========================================

    const missionControl =
        document.querySelector(".mission-control");

    if (missionControl) {

        missionControl.addEventListener(
            "mouseenter",
            () => {

                missionControl.classList.add(
                    "mission-active"
                );

            }
        );


        missionControl.addEventListener(
            "mouseleave",
            () => {

                missionControl.classList.remove(
                    "mission-active"
                );

            }
        );

    }


    // ==========================================
    // CONTACT ACTION FEEDBACK
    // ==========================================

    const contactLinks =
        document.querySelectorAll(
            ".contact-actions a"
        );

    contactLinks.forEach(link => {

        link.addEventListener("click", () => {

            link.classList.add("launching");

            setTimeout(() => {

                link.classList.remove("launching");

            }, 600);

        });

    });


    // ==========================================
    // KEYBOARD ACCESSIBILITY
    // ==========================================

    document.addEventListener("keydown", event => {

        // ESC closes mobile menu
        if (event.key === "Escape") {

            if (nav) {

                nav.classList.remove("active");

            }

            if (menuButton) {

                menuButton.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }


        // ENTER activates welcome screen
        if (
            event.key === "Enter" &&
            welcomeScreen &&
            !welcomeScreen.classList.contains("hidden")
        ) {

            if (enterButton) {

                enterButton.click();

            }

        }

    });


    // ==========================================
    // PAGE LOAD COMPLETE
    // ==========================================

    window.addEventListener("load", () => {

        document.body.classList.add("site-loaded");

        console.log("🟢 STUART HQ SYSTEM ONLINE");
        console.log("🚀 CREATIVE MODE: ACTIVE");
        console.log("🛠️ BUILD STATUS: READY");
        console.log("🎯 MISSION: CREATE");

    });


    // ==========================================
    // INITIAL ROOM
    // ==========================================

    document.body.classList.add("room-home");


    // ==========================================
    // ROOM SYSTEM
    // ==========================================

    const roomLinks = document.querySelectorAll(
        'nav a[href="#home"], nav a[href="#about"], nav a[href="#projects"], nav a[href="#contact"]'
    );

    const roomNames = {

        home: "COMMAND CENTER",

        about: "PROFILE ROOM",

        projects: "MISSION CONTROL",

        contact: "COMMUNICATION ROOM"

    };


    roomLinks.forEach(link => {

        link.addEventListener("click", () => {

            const roomId =
                link.getAttribute("href")
                    .replace("#", "");

            const roomName =
                roomNames[roomId];

            console.log(
                `🚀 ENTERING ${roomName}`
            );


            document.body.classList.remove(
                "room-home",
                "room-about",
                "room-projects",
                "room-contact"
            );


            document.body.classList.add(
                `room-${roomId}`
            );

        });

    });


    // ==========================================
    // SYSTEM STARTUP MESSAGE
    // ==========================================

    console.log("==========================================");
    console.log("   STUART PERSONAL WEBSITE");
    console.log("   SYSTEM ONLINE");
    console.log("   CREATIVE MODE ACTIVE");
    console.log("   ROOM SYSTEM READY");
    console.log("   WELCOME SYSTEM READY");
    console.log("==========================================");

});

// ==========================================
// NEW FEATURES — STUART HQ v2
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // BOOT LOADER
    // ==========================================

    const bootLoader = document.querySelector("#boot-loader");
    const bootBarFill = document.querySelector("#boot-bar-fill");
    const bootPercent = document.querySelector("#boot-percent");

    if (bootLoader && bootBarFill && bootPercent) {

        let progress = 0;

        const bootInterval = setInterval(() => {

            progress += Math.random() * 18 + 6;

            if (progress >= 100) {
                progress = 100;
            }

            bootBarFill.style.width = `${progress}%`;
            bootPercent.textContent = `${Math.floor(progress)}%`;

            if (progress >= 100) {

                clearInterval(bootInterval);

                setTimeout(() => {
                    bootLoader.classList.add("hidden");
                }, 300);

            }

        }, 140);

    }


    // ==========================================
    // SCROLL PROGRESS BAR
    // ==========================================

    const scrollProgressBar = document.querySelector("#scroll-progress-bar");

    function updateScrollProgress() {

        if (!scrollProgressBar) return;

        const scrollTop = window.scrollY;
        const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        scrollProgressBar.style.width = `${percent}%`;

    }

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();


    // ==========================================
    // HERO TYPED ROLE CYCLER
    // ==========================================

    const typedRoleEl = document.querySelector("#typed-role");

    if (typedRoleEl) {

        const roles = ["CREATOR", "DREAMER", "BUILDER", "EXPLORER", "INNOVATOR"];

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = false;

        function typeRole() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                charIndex++;

                if (charIndex >= currentRole.length) {
                    deleting = false;
                    charIndex = currentRole.length;

                    typedRoleEl.textContent = currentRole;

                    setTimeout(() => {
                        deleting = true;
                        typeRole();
                    }, 1500);

                    return;
                }

            } else {

                charIndex--;

                if (charIndex <= 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    charIndex = 0;
                }

            }

            typedRoleEl.textContent = currentRole.substring(0, charIndex);

            setTimeout(typeRole, deleting ? 55 : 90);

        }

        setTimeout(typeRole, 2000);

    }


    // ==========================================
    // STAT COUNTERS
    // ==========================================

    const statNumbers = document.querySelectorAll(".stat-number");

    if (statNumbers.length && "IntersectionObserver" in window) {

        const statObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10) || 0;

                    let current = 0;
                    const duration = 1200;
                    const stepTime = 20;
                    const steps = duration / stepTime;
                    const increment = target / steps;

                    const counterInterval = setInterval(() => {

                        current += increment;

                        if (current >= target) {
                            current = target;
                            clearInterval(counterInterval);
                        }

                        el.textContent = Math.floor(current);

                    }, stepTime);

                    statObserver.unobserve(el);

                });

            },
            { threshold: 0.4 }
        );

        statNumbers.forEach(el => statObserver.observe(el));

    }


    // ==========================================
    // COPY EMAIL BUTTON
    // ==========================================

    const copyEmailBtn = document.querySelector("#copy-email-btn");
    const toast = document.querySelector("#toast");

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("visible");

        clearTimeout(showToast._timer);

        showToast._timer = setTimeout(() => {
            toast.classList.remove("visible");
        }, 2200);

    }

    if (copyEmailBtn) {

        copyEmailBtn.addEventListener("click", async () => {

            const email = copyEmailBtn.dataset.email;

            try {

                await navigator.clipboard.writeText(email);
                showToast("📋 Email copied to clipboard");

            } catch (error) {

                showToast("Couldn't copy — email is " + email);

            }

        });

    }


    // ==========================================
    // CURSOR GLOW (desktop only)
    // ==========================================

    const cursorGlow = document.querySelector("#cursor-glow");

    if (cursorGlow && window.matchMedia("(hover: hover)").matches) {

        document.addEventListener("mousemove", event => {

            cursorGlow.style.transform =
                `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;

            cursorGlow.classList.add("visible");

        });

        document.addEventListener("mouseleave", () => {
            cursorGlow.classList.remove("visible");
        });

    }


    // ==========================================
    // STARFIELD CANVAS BACKGROUND
    // ==========================================

    const starCanvas = document.querySelector("#starfield");

    if (starCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        const ctx = starCanvas.getContext("2d");

        let stars = [];
        let width, height;

        function resizeCanvas() {

            width = starCanvas.width = window.innerWidth;
            height = starCanvas.height = window.innerHeight;

            const starCount = Math.floor((width * height) / 9000);

            stars = Array.from({ length: starCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.4 + 0.3,
                speed: Math.random() * 0.15 + 0.03,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2
            }));

        }

        function drawStars(time) {

            ctx.clearRect(0, 0, width, height);

            stars.forEach(star => {

                star.y += star.speed;

                if (star.y > height) {
                    star.y = 0;
                    star.x = Math.random() * width;
                }

                const twinkle =
                    0.4 + 0.6 * Math.abs(Math.sin(time * star.twinkleSpeed + star.twinklePhase));

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(121, 194, 255, ${twinkle * 0.8})`;
                ctx.fill();

            });

            requestAnimationFrame(drawStars);

        }

        window.addEventListener("resize", resizeCanvas, { passive: true });
        resizeCanvas();
        requestAnimationFrame(drawStars);

    }


    // ==========================================
    // JARVIS EASTER EGG
    // ==========================================

    let keyBuffer = "";

    document.addEventListener("keydown", event => {

        if (event.key.length > 1) return;

        keyBuffer = (keyBuffer + event.key).slice(-6).toLowerCase();

        if (keyBuffer === "jarvis") {

            console.log("%c🤖 JARVIS MODULE: STANDING BY...", "color:#4da6ff; font-weight:bold; font-size:14px;");
            showToast("🤖 JARVIS module: standing by...");

        }

    });

});
