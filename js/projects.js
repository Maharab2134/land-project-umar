document.addEventListener("DOMContentLoaded", function () {
  initProjectFilter();
  setCurrentYear();
  initRevealAnimation();
  setActiveNavLink();
});

function initProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  if (!filterButtons.length || !projectItems.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filterValue = this.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      projectItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });
    });
  });
}

function setCurrentYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

function initRevealAnimation() {
  const revealItems = document.querySelectorAll(
    ".project-card, .location-section, .projects-cta",
  );

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("show"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setActiveNavLink() {
  const normalizePath = (value) => {
    if (!value) return "/";

    let path = value.split("#")[0].split("?")[0];
    if (!path.startsWith("/")) {
      path = `/${path}`;
    }

    if (path === "/index" || path === "/index.html") {
      return "/";
    }

    if (path.endsWith(".html")) {
      path = path.slice(0, -5);
    }

    if (path.length > 1 && path.endsWith("/")) {
      path = path.slice(0, -1);
    }

    return path || "/";
  };

  const currentPath = normalizePath(window.location.pathname);
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    const linkPath = normalizePath(link.getAttribute("href"));

    if (linkPath === currentPath) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
