/* ============================================
   MIDTOWN AABASHON LTD — contact.js (Fixed)
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {
  setCurrentYear();
  setActiveNavLink();
  prefillProjectSelection();
  initFormValidation();
});

/* ─── Year ─────────────────────────────────── */
function setCurrentYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = new Date().getFullYear();
}

/* ─── Active Nav ────────────────────────────── */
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
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    const href = normalizePath(link.getAttribute("href"));
    if (href === currentPath) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* ─── Pre-fill Project ──────────────────────── */
function prefillProjectSelection() {
  const selectedProject = sessionStorage.getItem("selectedProject");
  const projectSelect = document.getElementById("project");
  if (!selectedProject || !projectSelect) return;

  for (let option of projectSelect.options) {
    if (option.text.toLowerCase().includes(selectedProject.toLowerCase())) {
      projectSelect.value = option.value;
      break;
    }
  }
  sessionStorage.removeItem("selectedProject");
}

/* ─── Form Validation & Submission ─────────── */
function initFormValidation() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  /* Real-time: clear invalid state on input */
  form.querySelectorAll("input, textarea, select").forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("is-invalid"));
    field.addEventListener("change", () =>
      field.classList.remove("is-invalid"),
    );
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    /* Required fields */
    this.querySelectorAll("[required]").forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("is-invalid");
        isValid = false;
      } else {
        field.classList.remove("is-invalid");
      }
    });

    /* Email format */
    const emailField = document.getElementById("email");
    if (emailField && emailField.value && !isValidEmail(emailField.value)) {
      emailField.classList.add("is-invalid");
      isValid = false;
    }

    /* Phone format */
    const phoneField = document.getElementById("phone");
    if (phoneField && phoneField.value && !isValidPhone(phoneField.value)) {
      phoneField.classList.add("is-invalid");
      isValid = false;
    }

    if (!isValid) {
      /* Scroll to first invalid field */
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        firstInvalid.focus();
      }
      return;
    }

    /* Build WhatsApp message and open WhatsApp */
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = emailField ? emailField.value.trim() : "";
    const subject = document.getElementById("subject");
    const subjectText = subject
      ? subject.options[subject.selectedIndex].text
      : "";
    const project = document.getElementById("project");
    const projectText = project
      ? project.options[project.selectedIndex].text
      : "";
    const message = document.getElementById("message").value.trim();

    const waMessage =
      `*New Enquiry – MIDTOWN AABASHON LTD*\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      (email ? `*Email:* ${email}\n` : "") +
      `*Subject:* ${subjectText}\n` +
      (projectText && projectText !== "Any Project"
        ? `*Project:* ${projectText}\n`
        : "") +
      `\n*Message:*\n${message}`;

    const waURL =
      "https://wa.me/8801950010200?text=" + encodeURIComponent(waMessage);

    /* Show success feedback */
    showSuccessMessage(form);

    /* Open WhatsApp in new tab */
    window.open(waURL, "_blank");

    /* Reset form */
    form.reset();
  });
}

/* ─── Success Message ───────────────────────── */
function showSuccessMessage(form) {
  /* Remove any existing success banner */
  const existing = document.getElementById("formSuccessBanner");
  if (existing) existing.remove();

  const banner = document.createElement("div");
  banner.id = "formSuccessBanner";
  banner.style.cssText = `
    background: linear-gradient(135deg, #1f9d55, #39a949);
    color: #fff;
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 20px;
    font-weight: 600;
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    gap: 12px;
    animation: fadeIn 0.4s ease;
  `;
  banner.innerHTML = `
    <i class="fa-solid fa-circle-check" style="font-size:1.3rem;"></i>
    <span>আপনার বার্তা পাঠানো হচ্ছে WhatsApp-এ। ধন্যবাদ! আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।</span>
  `;

  form.insertAdjacentElement("beforebegin", banner);

  /* Auto remove after 6 seconds */
  setTimeout(() => {
    banner.style.opacity = "0";
    banner.style.transition = "opacity 0.5s ease";
    setTimeout(() => banner.remove(), 500);
  }, 6000);
}

/* ─── Helpers ───────────────────────────────── */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[0-9+\-\s()]{10,}$/.test(phone);
}
