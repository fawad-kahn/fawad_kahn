import { useEffect } from "react";

// Animations and interactions from the original app.js
export default function usePortfolioEffects() {
  useEffect(() => {
    const controller = new AbortController();
    const on = (target, type, handler) =>
      target.addEventListener(type, handler, { signal: controller.signal });
    let frame;

    // DOM Elements
    const preloader = document.getElementById("preloader");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const menuToggle = document.getElementById("menuToggle");
    const navLinksContainer = document.getElementById("navLinks");
    const scrollTop = document.getElementById("scrollTop");
    const hireModal = document.getElementById("hireModal");
    const modalClose = document.getElementById("modalClose");
    const contactForm = document.getElementById("contactForm");

    // ============================================
    // PRELOADER
    // ============================================
    let preloaderTimer;
    const hidePreloader = () => {
      preloaderTimer = setTimeout(() => {
        preloader.classList.add("hidden");
        document.body.style.overflow = "auto";
      }, 2500);
    };
    if (document.readyState === "complete") hidePreloader();
    else on(window, "load", hidePreloader);

    document.body.style.overflow = "hidden";

    // ============================================
    // CUSTOM CURSOR
    // ============================================
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    on(window, "mousemove", (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;

      cursorOutline.animate(
        {
          left: `${posX}px`,
          top: `${posY}px`,
        },
        { duration: 500, fill: "forwards" },
      );
    });

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll(
      "a, button, .project-card, .service-card, .skill-category",
    );

    interactiveElements.forEach((el) => {
      if (el.closest("#projectsGrid")) return;
      on(el, "mouseenter", () => {
        cursorOutline.style.width = "60px";
        cursorOutline.style.height = "60px";
        cursorOutline.style.borderColor = "var(--primary)";
        cursorOutline.style.background = "rgba(2, 245, 161, 0.1)";
      });

      on(el, "mouseleave", () => {
        cursorOutline.style.width = "40px";
        cursorOutline.style.height = "40px";
        cursorOutline.style.borderColor = "var(--primary)";
        cursorOutline.style.background = "transparent";
      });
    });

    // ============================================
    // NAVIGATION
    // ============================================
    // Navbar scroll effect
    on(window, "scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      // Scroll to top button
      if (window.scrollY > 500) {
        scrollTop.classList.add("visible");
      } else {
        scrollTop.classList.remove("visible");
      }

      // Active nav link
      updateActiveNavLink();
    });

    // Mobile menu toggle
    on(menuToggle, "click", () => {
      menuToggle.classList.toggle("active");
      navLinksContainer.classList.toggle("active");
      document.body.style.overflow = navLinksContainer.classList.contains("active")
        ? "hidden"
        : "auto";
    });

    // Close mobile menu on link click
    navLinks.forEach((link) => {
      on(link, "click", () => {
        menuToggle.classList.remove("active");
        navLinksContainer.classList.remove("active");
        document.body.style.overflow = "auto";
      });
    });

    // Active nav link on scroll
    function updateActiveNavLink() {
      const sections = document.querySelectorAll("section[id]");
      const scrollY = window.scrollY;

      sections.forEach((section) => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${sectionId}`) {
              link.classList.add("active");
            }
          });
        }
      });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      on(anchor, "click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });

    // Scroll to top
    on(scrollTop, "click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });

    // ============================================
    // HIRE MODAL
    // ============================================
    const hireBtns = document.querySelectorAll(".hire-btn");

    function openHireModal() {
      hireModal.classList.add("active");
      document.body.classList.add("modal-open");
      document.body.style.overflow = "hidden";
    }

    function closeHireModal() {
      hireModal.classList.remove("active");
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "auto";
    }

    hireBtns.forEach((btn) => {
      on(btn, "click", (e) => {
        e.preventDefault();
        openHireModal();
      });
    });

    on(modalClose, "click", () => {
      closeHireModal();
    });

    on(hireModal, "click", (e) => {
      if (e.target === hireModal) {
        closeHireModal();
      }
    });

    // ============================================
    // CONTACT FORM
    // ============================================
    on(contactForm, "submit", async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector(".btn-submit");
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const projectType = document.getElementById("projectType").value;
      const budgetRange = document.getElementById("budgetRange").value;
      const message = document.getElementById("message").value.trim();

      // Show loading
      submitBtn.classList.add("loading");

      // Simulate short delay for feedback
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success
      submitBtn.classList.remove("loading");
      submitBtn.classList.add("success");

      // Send WhatsApp message directly to the provided number
      const whatsappText = encodeURIComponent(
        `*New Contact from Portfolio*\n\n` +
        `*Name :* ${name}\n` +
        `*Email :* ${email}\n` +
        `*Project Type :* ${projectType}\n` +
        `*Budget Range :* ${budgetRange}\n\n` +
        `*Message :*\n${message}`,
      );

      window.open(`https://wa.me/923315348543?text=${whatsappText}`, "_blank");

      // Reset form after delay
      setTimeout(() => {
        contactForm.reset();
        submitBtn.classList.remove("success");
      }, 2500);
    });

    // ============================================
    // ANIMATED COUNTERS
    // ============================================
    function animateCounter(el) {
      const target = parseInt(el.dataset.count);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + (el.dataset.suffix || "");
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current) + (el.dataset.suffix || "");
        }
      }, 16);
    }

    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    document.querySelectorAll(".stat-number[data-count]").forEach((counter) => {
      counterObserver.observe(counter);
    });

    // ============================================
    // SKILL BARS ANIMATION
    // ============================================
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progress = entry.target;
            const width = progress.dataset.width;
            setTimeout(() => {
              progress.style.width = width + "%";
            }, 200);
            skillObserver.unobserve(progress);
          }
        });
      },
      { threshold: 0.5 },
    );

    document.querySelectorAll(".skill-progress").forEach((bar) => {
      skillObserver.observe(bar);
    });

    // ============================================
    // AOS (Animate On Scroll) - Custom Implementation
    // ============================================
    function initAOS() {
      const aosElements = [...document.querySelectorAll("[data-aos]")].filter(
        (el) => !el.closest("#projectsGrid"),
      );

      const aosObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = entry.target.dataset.aosDelay || 0;
              setTimeout(() => {
                entry.target.classList.add("aos-animate");
              }, delay);
              aosObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 },
      );

      aosElements.forEach((el) => aosObserver.observe(el));
      return aosObserver;
    }

    const aosObserver = initAOS();

    // ============================================
    // PARALLAX EFFECT
    // ============================================
    on(window, "scroll", () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll(".glow-orb");

      parallaxElements.forEach((el, index) => {
        const speed = 0.2 + index * 0.1;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });

    // ============================================
    // TYPING EFFECT (Optional - for hero subtitle)
    // ============================================
    function typeWriter(element, text, speed = 50) {
      let i = 0;
      element.textContent = "";

      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      }

      type();
    }

    // ============================================
    // PARTICLE EFFECT (Canvas)
    // ============================================
    function createParticles() {
      const canvas = document.createElement("canvas");
      canvas.id = "particles";
      canvas.style.cssText =
        "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.3;";
      document.body.insertBefore(canvas, document.body.firstChild);

      const ctx = canvas.getContext("2d");
      let particles = [];
      const particleCount = 50;

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      resize();
      on(window, "resize", resize);

      class Particle {
        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 2 + 0.5;
          this.speedX = Math.random() * 0.5 - 0.25;
          this.speedY = Math.random() * 0.5 - 0.25;
          this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
          this.x += this.speedX;
          this.y += this.speedY;

          if (this.x > canvas.width) this.x = 0;
          if (this.x < 0) this.x = canvas.width;
          if (this.y > canvas.height) this.y = 0;
          if (this.y < 0) this.y = canvas.height;
        }

        draw() {
          ctx.fillStyle = `rgba(2, 245, 161, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle) => {
          particle.update();
          particle.draw();
        });

        // Draw connections
        particles.forEach((a, i) => {
          particles.slice(i + 1).forEach((b) => {
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
              ctx.strokeStyle = `rgba(2, 245, 161, ${0.1 * (1 - distance / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          });
        });

        frame = requestAnimationFrame(animate);
      }

      animate();
    }

    // Initialize particles
    createParticles();

    // ============================================
    // MAGNETIC BUTTON EFFECT
    // ============================================
    document.querySelectorAll(".btn, .social-link").forEach((btn) => {
      on(btn, "mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      on(btn, "mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });

    // ============================================
    // GLITCH EFFECT ON LOGO (Optional)
    // ============================================
    const logo = document.querySelector(".logo");
    const logoText = logo.querySelector(".logo-text");
    const originalText = logoText.textContent;

    on(logo, "mouseenter", () => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      let iterations = 0;

      const interval = setInterval(() => {
        logoText.textContent = originalText
          .split("")
          .map((char, index) => {
            if (index < iterations) return originalText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        if (iterations >= originalText.length) clearInterval(interval);
        iterations += 1 / 3;
      }, 30);
    });

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    on(document, "keydown", (e) => {
      if (e.key === "Escape") {
        closeHireModal();
        navLinksContainer.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    });

    // ============================================
    // PERFORMANCE: Pause animations when tab is hidden
    // ============================================
    on(document, "visibilitychange", () => {
      if (document.hidden) {
        document.body.classList.add("paused");
      } else {
        document.body.classList.remove("paused");
      }
    });

    // ============================================
    // CONSOLE EASTER EGG
    // ============================================
    console.log(
      "%c👋 Hey there!",
      "font-size: 24px; color: #02F5A1; font-weight: bold;",
    );
    console.log(
      "%cWelcome to Fawad Khan's Portfolio!",
      "font-size: 16px; color: #8ba3ab;",
    );
    console.log(
      "%cLooking for a Full Stack Developer? Let's connect!",
      "font-size: 14px; color: #02F5A1;",
    );
    console.log(
      "%c📧 ifawadkahn@gmail.com | 📱 +92 331 534 8543",
      "font-size: 12px; color: #5a7a85;",
    );

    return () => {
      controller.abort();
      clearTimeout(preloaderTimer);
      cancelAnimationFrame(frame);
      counterObserver.disconnect();
      skillObserver.disconnect();
      aosObserver.disconnect();
      document.getElementById("particles")?.remove();
    };
  }, []);
}
