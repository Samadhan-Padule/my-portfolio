/* ==========================================
   PORTFOLIO JAVASCRIPT
   Part 1 — Navbar, menu, smooth scroll, scroll-spy, progress bar
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const loader = document.querySelector(".loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.add("loaded");
 }, 1200);
});
    /* ===============================
       SELECT ELEMENTS
    =============================== */

    const navbar = document.querySelector(".navbar");
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const progressBar = document.querySelector(".scroll-progress");

    /* ===============================
       STICKY NAVBAR
    =============================== */

    function stickyNavbar() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    }

    window.addEventListener("scroll", stickyNavbar);

    /* ===============================
       HAMBURGER MENU
       Fix: aria-expanded was never updated, so screen-reader users
       had no way to know whether the menu was open or closed.
    =============================== */

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");
            hamburger.classList.toggle("active", isOpen);
            hamburger.setAttribute("aria-expanded", String(isOpen));

        });

    }

    /* ===============================
       CLOSE MENU AFTER CLICK
    =============================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (hamburger) {
                hamburger.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            }
            if (navMenu) {
                navMenu.classList.remove("active");
            }

        });

    });

    /* ===============================
       SMOOTH SCROLL
    =============================== */

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const target = document.querySelector(targetId);

                if (target) {

                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }

        });

    });

    /* ===============================
       ACTIVE NAV LINK (scroll-spy)
    =============================== */

    const sections = document.querySelectorAll("section[id]");

    function highlightNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", highlightNav);
    highlightNav();

    /* ===============================
       SCROLL PROGRESS BAR
    =============================== */

    function updateProgressBar() {

        const scrollTop = document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        if (progressBar) {

            progressBar.style.width = progress + "%";

        }

    }

    window.addEventListener("scroll", updateProgressBar);

});

/* ==========================================
   PART 2
   Reveal Animation
   Skill Bars
   Stat Counters
   Back To Top
========================================== */

/* ===============================
   SCROLL REVEAL
=============================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ===============================
   SKILL PROGRESS BAR
=============================== */

const progressBars = document.querySelectorAll(".progress-bar");

let skillsAnimated = false;

function animateSkills() {

    const skillsSection = document.querySelector("#skills");

    if (!skillsSection) return;

    const sectionTop = skillsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100 && !skillsAnimated) {

        progressBars.forEach(bar => {

            const value = bar.dataset.width;

            bar.style.width = value + "%";

        });

        skillsAnimated = true;

    }

}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

/* ===============================
   STAT COUNTER ANIMATION
   Fix: this used to look for ".counter" elements inside a ".stats"
   container, but the markup actually uses ".stat-number" elements
   inside ".hero-stats" — the selectors never matched anything, so
   the hero counters stayed at "0" forever. Selectors now match the
   real markup.
=============================== */

const counters = document.querySelectorAll(".stat-number");

function startCounter(counter) {

    const target = Number(counter.dataset.target);

    if (Number.isNaN(target)) return;

    let current = 0;

    const speed = target / 60 || 1;

    function updateCounter() {

        current += speed;

        if (current < target) {

            counter.innerText = Math.floor(current);

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target;

        }

    }

    updateCounter();

}

let counterStarted = false;

function runCounters() {

    const counterSection = document.querySelector(".hero-stats");

    if (!counterSection) return;

    const top = counterSection.getBoundingClientRect().top;

    if (top < window.innerHeight - 100 && !counterStarted) {

        counters.forEach(startCounter);

        counterStarted = true;

    }

}

window.addEventListener("scroll", runCounters);
window.addEventListener("load", runCounters);

/* ===============================
   BACK TO TOP BUTTON
=============================== */

const backToTop = document.querySelector(".back-to-top");

function toggleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}

window.addEventListener("scroll", toggleBackToTop);

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================
   PART 3
   Typing Effect
   Ripple Effect
   Contact Form Validation + Submit
   Footer Year
   Lazy Loading
========================================== */

/* ===============================
   TYPING EFFECT
   Fix: this file used to define the typing effect twice — once
   targeting ".typing-text" (a class that doesn't exist anywhere in
   the HTML, so that whole block silently did nothing) and once
   targeting "#typedText" (the element that actually exists). The
   dead block was removed and only the working version is kept.
=============================== */

const typedText = document.getElementById("typedText");

if (typedText) {

    const typedWords = [
        "Web Developer",
        "Java Developer",
        "AI Enthusiast",
        "Frontend Developer",
        "Data Science Student"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {

        const current = typedWords[wordIndex];

        if (!deleting) {

            typedText.textContent = current.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === current.length) {

                deleting = true;

                setTimeout(type, 1500);

                return;
            }

        } else {

            typedText.textContent = current.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % typedWords.length;
            }

        }

        setTimeout(type, deleting ? 60 : 120);
    }

    type();

}

/* ===============================
   BUTTON RIPPLE EFFECT
=============================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";

        ripple.className = "ripple";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ===============================
   CONTACT FORM
   Fix 1: the form has "novalidate" (which turns off the browser's
   built-in validation popups) but there was no JavaScript validation
   to replace it, and the #nameError / #emailError / etc. spans in the
   HTML were never filled in. That meant empty or invalid fields could
   be submitted silently. Basic validation now runs before sending and
   reports errors using those existing spans.
   Fix 2: the fetch() call to the Google Apps Script endpoint had no
   "mode" set. Apps Script web apps don't return CORS headers, so the
   browser blocked the response and logged a CORS error to the console
   — and the code always fell into the catch block and told the user
   the message failed, even when it actually sent. Using
   mode: "no-cors" avoids the CORS error (the response is opaque, so
   we can no longer read it, but that's expected for this kind of
   endpoint and is the standard workaround for Apps Script forms).
=============================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const fields = {
        name: {
            input: document.getElementById("name"),
            error: document.getElementById("nameError"),
            validate: (v) => v.trim().length >= 2,
            message: "Please enter your full name (min 2 characters)."
        },
        email: {
            input: document.getElementById("email"),
            error: document.getElementById("emailError"),
            validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
            message: "Please enter a valid email address."
        },
        mobile: {
            input: document.getElementById("mobile"),
            error: document.getElementById("mobileError"),
            validate: (v) => v.replace(/[^0-9]/g, "").length >= 10,
            message: "Please enter a valid mobile number (min 10 digits)."
        },
        subject: {
            input: document.getElementById("subject"),
            error: document.getElementById("subjectError"),
            validate: (v) => v.trim().length >= 3,
            message: "Subject must be at least 3 characters."
        },
        message: {
            input: document.getElementById("message"),
            error: document.getElementById("messageError"),
            validate: (v) => v.trim().length >= 10,
            message: "Message must be at least 10 characters."
        }
    };

    const submitBtn = document.getElementById("submitBtn");
    const formSuccess = document.getElementById("formSuccess");

    function validateField(field) {

        if (!field.input) return true;

        const valid = field.validate(field.input.value || "");

        field.input.classList.toggle("input-error", !valid);

        if (field.error) {
            field.error.textContent = valid ? "" : field.message;
        }

        return valid;
    }

    Object.values(fields).forEach(field => {

        if (!field.input) return;

        field.input.addEventListener("blur", () => validateField(field));

    });

    contactForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        let isValid = true;

        Object.values(fields).forEach(field => {

            if (!validateField(field)) {
                isValid = false;
            }

        });

        if (!isValid) {

            if (formSuccess) {
                formSuccess.textContent = "Please fix the highlighted fields.";
                formSuccess.className = "form-success error";
            }

            return;
        }

        const formData = {
            name: fields.name.input.value.trim(),
            email: fields.email.input.value.trim(),
            mobile: fields.mobile.input.value.trim(),
            subject: fields.subject.input.value.trim(),
            message: fields.message.input.value.trim()
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        if (formSuccess) {
            formSuccess.textContent = "";
            formSuccess.className = "form-success";
        }

        try {

            await fetch(
    "https://script.google.com/macros/s/AKfycbyXv7TeZnLkqxr8ccLwuYPUuNZbupc88wGG9QsFUS6ZfCqv_3vomMxGXjAvUPpOpiAD/exec",
    {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(formData)
    }
);

            if (formSuccess) {
                formSuccess.textContent = "✅ Message sent successfully!";
                formSuccess.className = "form-success success";
            }

            contactForm.reset();

        } catch (error) {

            console.error(error);

            if (formSuccess) {
                formSuccess.textContent = "❌ Failed to send message. Please try again.";
                formSuccess.className = "form-success error";
            }

        } finally {

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            }

        }

    });

}

/* ===============================
   FOOTER YEAR
   Fix: the HTML span has id="currentYear", but this used to query
   "#year", which doesn't exist — so the copyright year was always
   blank. Selector now matches the actual id.
=============================== */

const yearEl = document.querySelector("#currentYear");

if (yearEl) {

    yearEl.textContent = new Date().getFullYear();

}

/* ===============================
   LAZY IMAGE LOADING
   (Kept for any future <img data-src="..."> usage; none of the
   current images use data-src since they already use the native
   loading="lazy" attribute, so this simply finds nothing to do.)
=============================== */

const lazyImages = document.querySelectorAll("img[data-src]");

if (lazyImages.length) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const img = entry.target;

                img.src = img.dataset.src;

                img.removeAttribute("data-src");

                observer.unobserve(img);

            }

        });

    });

    lazyImages.forEach(img => observer.observe(img));

}

/* ===============================
   PAGE LOADED
=============================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});
tsParticles.load("tsparticles", {
  background: {
    color: {
      value: "transparent"
    }
  },

  particles: {
    number: {
      value: 60
    },

    color: {
      value: ["#6C63FF", "#00C6FF"]
    },

    links: {
      enable: true,
      color: "#6C63FF",
      distance: 150,
      opacity: 0.3
    },

    move: {
      enable: true,
      speed: 2
    },

    opacity: {
      value: 0.5
    },

    size: {
      value: 3
    }
  },
  interactivity: {
  events: {
    onHover: {
      enable: true,
      mode: "grab"
    },
    onClick: {
      enable: true,
      mode: "push"
    }
  },

  modes: {
    grab: {
      distance: 180,
      links: {
        opacity: 0.8
      }
    },

    push: {
      quantity: 4
    }
  }
}
});
/* ===============================
   MOUSE GLOW
=============================== */

const cursorGlow = document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;

    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";

    requestAnimationFrame(animateGlow);
}

animateGlow();
let glowTimeout;

document.addEventListener("mousemove", () => {

    cursorGlow.classList.add("active");

    clearTimeout(glowTimeout);

    glowTimeout = setTimeout(() => {
        cursorGlow.classList.remove("active");
    }, 150);

});
/* ===============================
   CUSTOM CURSOR
=============================== */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
/* ===========================
   PROJECT VIDEO MODAL
=========================== */

const videoTrigger = document.querySelector(".video-trigger");
const videoModal = document.getElementById("videoModal");
const video = document.getElementById("projectVideo");
const closeVideo = document.querySelector(".close-video");

videoTrigger.addEventListener("click", () => {

    const src = videoTrigger.dataset.video;

    video.querySelector("source").src = src;

    video.load();

    videoModal.classList.add("active");

    video.play();

});

closeVideo.addEventListener("click", () => {

    video.pause();

    video.currentTime = 0;

    videoModal.classList.remove("active");

});

videoModal.addEventListener("click",(e)=>{

    if(e.target===videoModal){

        video.pause();

        video.currentTime=0;

        videoModal.classList.remove("active");

    }

});