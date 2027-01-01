(function () {
  "use strict";

  const THEME_STORAGE_KEY = "sahil_portfolio_theme";
  const CUSTOM_PROJECTS_KEY = "sahil_portfolio_custom_projects";

  const defaultProjects = [
    {
      id: "techverse-2",
      title: "Techverse 2.0 Smart Education",
      category: "Web",
      description:
        "A smart education web platform designed to streamline student learning resources, interactive modules, and structured academic navigation.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      image: "assets/images/project-techverse.svg",
      link: "https://github.com/sahilthosar35",
      custom: false
    },
    {
      id: "restaurant-billing",
      title: "Restaurant Billing System",
      category: "Java",
      description:
        "A console and logic-driven Java application for managing menu items, calculating itemized bills, applying taxes, and printing clean receipts.",
      tech: ["Java", "OOP", "Collections", "CLI"],
      image: "assets/images/project-billing.svg",
      link: "https://github.com/sahilthosar35/Syntecxhub_Restaurant_Billing_System",
      custom: false
    },
    {
      id: "expense-tracker",
      title: "Week 5 Expense Tracker",
      category: "AI/Tools",
      description:
        "An interactive daily expense tracking utility supporting instant transaction logging, category summaries, and persistent browser storage.",
      tech: ["JavaScript", "LocalStorage", "DOM", "CSS Grid"],
      image: "assets/images/project-expense.svg",
      link: "https://github.com/sahilthosar35/expense-tracker",
      custom: false
    }
  ];

  let activeCategory = "All";
  let searchQuery = "";

  // DOM References
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsEmpty = document.getElementById("projects-empty");
  const searchInput = document.getElementById("project-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const currentYearEl = document.getElementById("current-year");

  // Modal Elements
  const modal = document.getElementById("project-modal");
  const openModalBtn = document.getElementById("open-modal-btn");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const cancelModalBtn = document.getElementById("cancel-modal-btn");
  const addProjectForm = document.getElementById("add-project-form");
  const projTitleInput = document.getElementById("proj-title");
  const projCategoryInput = document.getElementById("proj-category");
  const projTechInput = document.getElementById("proj-tech");
  const projDescInput = document.getElementById("proj-desc");
  const projLinkInput = document.getElementById("proj-link");

  // Contact Form Elements
  const contactForm = document.getElementById("contact-form");
  const contactName = document.getElementById("contact-name");
  const contactEmail = document.getElementById("contact-email");
  const contactMessage = document.getElementById("contact-message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const contactSuccess = document.getElementById("contact-success");

  // Helpers
  function loadCustomProjects() {
    try {
      const saved = localStorage.getItem(CUSTOM_PROJECTS_KEY);
      if (!saved) {
        return [];
      }
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_error) {
      return [];
    }
  }

  function saveCustomProjects(projects) {
    localStorage.setItem(CUSTOM_PROJECTS_KEY, JSON.stringify(projects));
  }

  function getAllProjects() {
    return [...defaultProjects, ...loadCustomProjects()];
  }

  function getCategoryImage(category) {
    if (category === "Java") {
      return "assets/images/project-billing.svg";
    }
    if (category === "AI/Tools") {
      return "assets/images/project-expense.svg";
    }
    return "assets/images/project-techverse.svg";
  }

  // Theme Toggle
  function applyTheme(theme) {
    const resolvedTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", resolvedTheme);
    themeIcon.textContent = resolvedTheme === "dark" ? "\u2600" : "\u263E";
    localStorage.setItem(THEME_STORAGE_KEY, resolvedTheme);
  }

  function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else {
      applyTheme("light");
    }
  }

  // Mobile Menu
  function toggleMobileMenu() {
    const isOpen = navLinks.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  // Render Projects
  function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "card project-card";

    const img = document.createElement("img");
    img.className = "project-thumb";
    img.src = project.image || getCategoryImage(project.category);
    img.alt = `${project.title} preview graphic`;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "project-body";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category-badge";
    categoryBadge.textContent = project.category;
    meta.appendChild(categoryBadge);

    if (project.custom) {
      const customBadge = document.createElement("span");
      customBadge.className = "custom-badge";
      customBadge.textContent = "Custom";
      meta.appendChild(customBadge);
    }

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.tech.forEach(function (item) {
      const tag = document.createElement("span");
      tag.className = "tech-tag";
      tag.textContent = item;
      tags.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    const viewLink = document.createElement("a");
    viewLink.href = project.link || "https://github.com/sahilthosar35";
    viewLink.target = "_blank";
    viewLink.rel = "noopener noreferrer";
    viewLink.textContent = "View Project \u2192";
    actions.appendChild(viewLink);

    if (project.custom) {
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", function () {
        deleteCustomProject(project.id);
      });
      actions.appendChild(deleteBtn);
    }

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(tags);
    body.appendChild(actions);

    article.appendChild(img);
    article.appendChild(body);
    return article;
  }

  function renderProjects() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = getAllProjects().filter(function (project) {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const searchableText = [
        project.title,
        project.category,
        project.description,
        project.tech.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = query === "" || searchableText.includes(query);
      return matchesCategory && matchesQuery;
    });

    projectsGrid.innerHTML = "";
    filtered.forEach(function (project) {
      projectsGrid.appendChild(createProjectCard(project));
    });

    projectsEmpty.hidden = filtered.length > 0;
  }

  function deleteCustomProject(id) {
    const updated = loadCustomProjects().filter(function (item) {
      return item.id !== id;
    });
    saveCustomProjects(updated);
    renderProjects();
  }

  // Modal Controls
  function openModal() {
    modal.hidden = false;
    projTitleInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    addProjectForm.reset();
    document.getElementById("proj-title-error").textContent = "";
    document.getElementById("proj-tech-error").textContent = "";
    document.getElementById("proj-desc-error").textContent = "";
  }

  function handleAddProject(event) {
    event.preventDefault();
    const titleVal = projTitleInput.value.trim();
    const categoryVal = projCategoryInput.value;
    const techVal = projTechInput.value
      .split(",")
      .map(function (t) {
        return t.trim();
      })
      .filter(Boolean);
    const descVal = projDescInput.value.trim();
    const linkVal = projLinkInput.value.trim();

    let isValid = true;
    const titleErr = document.getElementById("proj-title-error");
    const techErr = document.getElementById("proj-tech-error");
    const descErr = document.getElementById("proj-desc-error");

    titleErr.textContent = "";
    techErr.textContent = "";
    descErr.textContent = "";

    if (titleVal.length < 3) {
      titleErr.textContent = "Title must be at least 3 characters.";
      isValid = false;
    }
    if (techVal.length === 0) {
      techErr.textContent = "Enter at least one technology.";
      isValid = false;
    }
    if (descVal.length < 10) {
      descErr.textContent = "Description must be at least 10 characters.";
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    const newProject = {
      id: "custom-" + Date.now(),
      title: titleVal,
      category: categoryVal,
      description: descVal,
      tech: techVal,
      image: getCategoryImage(categoryVal),
      link: linkVal || "https://github.com/sahilthosar35",
      custom: true
    };

    const customProjects = loadCustomProjects();
    customProjects.unshift(newProject);
    saveCustomProjects(customProjects);

    closeModal();
    activeCategory = "All";
    filterButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.category === "All");
    });
    renderProjects();
  }

  // Contact Form Validation
  function validateName() {
    const val = contactName.value.trim();
    if (val.length < 2) {
      nameError.textContent = "Please enter your full name (at least 2 characters).";
      contactName.classList.add("invalid");
      return false;
    }
    nameError.textContent = "";
    contactName.classList.remove("invalid");
    return true;
  }

  function validateEmail() {
    const val = contactEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(val)) {
      emailError.textContent = "Please enter a valid email address.";
      contactEmail.classList.add("invalid");
      return false;
    }
    emailError.textContent = "";
    contactEmail.classList.remove("invalid");
    return true;
  }

  function validateMessage() {
    const val = contactMessage.value.trim();
    if (val.length < 15) {
      messageError.textContent = "Message must be at least 15 characters long.";
      contactMessage.classList.add("invalid");
      return false;
    }
    messageError.textContent = "";
    contactMessage.classList.remove("invalid");
    return true;
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const validName = validateName();
    const validEmail = validateEmail();
    const validMessage = validateMessage();

    if (validName && validEmail && validMessage) {
      contactSuccess.hidden = false;
      contactForm.reset();
    } else {
      contactSuccess.hidden = true;
    }
  }

  // Event Listeners
  function bindEvents() {
    themeToggleBtn.addEventListener("click", function () {
      const currentTheme = htmlEl.getAttribute("data-theme");
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    menuToggleBtn.addEventListener("click", toggleMobileMenu);

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    searchInput.addEventListener("input", function (event) {
      searchQuery = event.target.value;
      renderProjects();
    });

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeCategory = button.dataset.category;
        filterButtons.forEach(function (btn) {
          btn.classList.toggle("active", btn === button);
        });
        renderProjects();
      });
    });

    openModalBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);
    cancelModalBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
    addProjectForm.addEventListener("submit", handleAddProject);

    contactName.addEventListener("input", function () {
      contactSuccess.hidden = true;
      validateName();
    });
    contactEmail.addEventListener("input", function () {
      contactSuccess.hidden = true;
      validateEmail();
    });
    contactMessage.addEventListener("input", function () {
      contactSuccess.hidden = true;
      validateMessage();
    });
    contactForm.addEventListener("submit", handleContactSubmit);
  }

  // Initialize
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
  initTheme();
  bindEvents();
  renderProjects();
})();
