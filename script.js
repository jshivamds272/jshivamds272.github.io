const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

const filters = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll(".project-card");
const projectStatus = document.querySelector(".project-status");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    filter.classList.add("active");
    filter.setAttribute("aria-pressed", "true");
    const category = filter.dataset.filter;

    projects.forEach((project) => {
      project.classList.toggle(
        "hidden",
        category !== "all" && project.dataset.category !== category
      );
    });
    const visibleCount = [...projects].filter((project) => !project.classList.contains("hidden")).length;
    projectStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
  });
});

const experienceFilters = document.querySelectorAll("[data-experience-filter]");
const experienceCards = document.querySelectorAll(".experience-card");
const experienceStatus = document.querySelector(".experience-status");

experienceFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    experienceFilters.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    filter.classList.add("active");
    filter.setAttribute("aria-pressed", "true");
    const category = filter.dataset.experienceFilter;

    experienceCards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "all" && card.dataset.experienceCategory !== category
      );
    });
    const visibleCount = [...experienceCards].filter((card) => !card.classList.contains("hidden")).length;
    experienceStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "role" : "roles"}`;
  });
});

const scrollProgress = document.querySelector(".scroll-progress span");
const scrollTopButton = document.querySelector(".scroll-top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
  scrollTopButton.classList.toggle("visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

const revealElements = document.querySelectorAll(
  ".section-heading, .about-grid, .expertise-card, .experience-card, .lendingkart-card, .award-card, .education-card, .project-card, .process-list li, .contact-inner"
);
const navTargets = [...navLinks.querySelectorAll('a[href^="#"]')]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  document.documentElement.classList.add("has-intersection-observer");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  revealElements.forEach((element) => {
    element.setAttribute("data-reveal", "");
    revealObserver.observe(element);
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  navTargets.forEach((target) => navObserver.observe(target));
}
