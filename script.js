const siteConfig = {
  contact: {
    email: "xabhay100@gmail.com",
    github_url: "https://github.com/iabhay10",
    linkedin_url: "https://www.linkedin.com/in/abhay-sachan-4598a4353/",
    instagram_url: "https://instagram.com/iabhay10",
    unsplash_url: "https://unsplash.com/@iabhay10"
  },
  projects: [
    {
      title: "Student Task Tracker",
      description: "A Python CLI app to manage assignments, deadlines, and priorities.",
      tech: "Python, JSON, CLI",
      demo_url: "https://github.com/your-username/task-tracker",
      repo_url: "https://github.com/your-username/task-tracker",
      status: "completed"
    },
    {
      title: "Weather Dashboard",
      description: "A responsive weather UI that consumes an API and displays city forecasts.",
      tech: "HTML, CSS, JavaScript, API",
      demo_url: "https://your-username.github.io/weather-dashboard",
      repo_url: "https://github.com/your-username/weather-dashboard",
      status: "in-progress"
    },
    {
      title: "Expense Visualizer",
      description: "A Python data analysis mini-project with visual summaries of monthly spending.",
      tech: "Python, Pandas, Matplotlib",
      demo_url: "https://github.com/your-username/expense-visualizer",
      repo_url: "https://github.com/your-username/expense-visualizer",
      status: "completed"
    }
  ]
};

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? siteConfig.projects
      : siteConfig.projects.filter((project) => project.status === filter);

  if (filtered.length === 0) {
    projectsGrid.innerHTML = "<p>No projects in this category yet.</p>";
    return;
  }

  const cards = filtered
    .map(
      (project) => `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p class="project-meta">${project.description}</p>
        <p class="project-meta"><strong>Tech:</strong> ${project.tech}</p>
        <span class="status ${project.status === "completed" ? "completed" : ""}">
          ${project.status}
        </span>
        <div class="project-links">
          <a href="${project.demo_url}" target="_blank" rel="noreferrer">Live / Demo</a>
          <a href="${project.repo_url}" target="_blank" rel="noreferrer">Code</a>
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.innerHTML = cards;
}

function wireProjectFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextFilter = button.dataset.filter;
      renderProjects(nextFilter);

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    });
  });
}

function wireMobileMenu() {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setContactLinks() {
  const emailLink = document.getElementById("email-link");
  const githubLink = document.getElementById("github-link");
  const linkedinLink = document.getElementById("linkedin-link");
  const instagramLink = document.getElementById("instagram-link");
  const unsplashLink = document.getElementById("unsplash-link");

  emailLink.href = `mailto:${siteConfig.contact.email}`;
  emailLink.textContent = siteConfig.contact.email;

  githubLink.href = siteConfig.contact.github_url;
  linkedinLink.href = siteConfig.contact.linkedin_url;
  instagramLink.href = siteConfig.contact.instagram_url;
  unsplashLink.href = siteConfig.contact.unsplash_url;
}

function setCurrentYear() {
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();
}

renderProjects();
wireProjectFilters();
wireMobileMenu();
setContactLinks();
setCurrentYear();
