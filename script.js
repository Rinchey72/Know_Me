// Build repeatable cards from data.js so content edits do not require layout edits.
const data = window.portfolioData;

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// About story chapters. Text is stored in data.js for easy editing.
const aboutStories = document.querySelector("#about-stories");
data.about.forEach((story, index) => {
  const article = make("article", "about-story reveal");
  article.style.setProperty("--story-index", index);
  const heading = make("h3", "about-story-title");
  heading.append(make("span", "story-icon", story.icon));
  heading.append(document.createTextNode(story.title));
  article.append(heading);
  const prose = make("div", "about-story-copy");
  story.paragraphs.forEach((paragraph) => prose.append(make("p", "", paragraph)));
  article.append(prose);
  aboutStories.append(article);
});
// Personal interest cards
const interestGrid = document.querySelector("#interest-grid");
data.interests.forEach((interest) => {
  const card = make("article", "interest-card");
  card.append(make("span", "interest-icon", interest.icon));
  card.append(make("h3", "", interest.title));
  card.append(make("p", "", interest.text));
  interestGrid.append(card);
});

// Areas of interest grouped for a quick scan.
const interestAreas = document.querySelector("#interest-areas");
data.interestAreas.forEach((group) => {
  const card = make("section", "interest-area-card");
  card.append(make("h3", "", group.title));
  const tags = make("div", "tags");
  group.items.forEach((item) => tags.append(make("span", "tag", item)));
  card.append(tags);
  interestAreas.append(card);
});

// Project cards. Change project links and copy in data.js.
const projectGrid = document.querySelector("#project-grid");
data.projects.forEach((project) => {
  const card = make("article", "project-card");
  card.append(make("span", "sample-label", "Sample project"));
  card.append(make("h3", "", project.title));
  card.append(make("p", "", project.description));
  const role = make("p", "project-meta");
  role.append(make("strong", "", "Role: "));
  role.append(document.createTextNode(project.role));
  card.append(role);
  const tools = make("div", "project-tools");
  project.tools.forEach((tool) => tools.append(make("span", "", tool)));
  card.append(tools);
  const links = make("div", "project-links");
  [["GitHub ↗", project.github], ["Demo ↗", project.demo]].forEach(([label, url]) => {
    const link = make("a", "", label);
    link.href = url;
    if (url.startsWith("http")) { link.target = "_blank"; link.rel = "noreferrer"; }
    links.append(link);
  });
  card.append(links);
  projectGrid.append(card);
});

// Placeholder entries for experience, certificates and achievements
const experienceList = document.querySelector("#experience-list");
data.experience.forEach((entry) => {
  const row = make("article", "experience-item");
  row.append(make("span", "experience-category", entry.category));
  const details = make("div");
  details.append(make("h3", "", entry.title));
  details.append(make("p", "", entry.detail));
  row.append(details);
  row.append(make("span", "sample-pill", "Sample, to be updated"));
  experienceList.append(row);
});

// Education is ordered newest first in data.js.
const educationList = document.querySelector("#education-list");
data.education.forEach((entry) => {
  const row = make("article", "education-item");
  row.append(make("h3", "", entry.level));
  row.append(make("p", "", entry.institution));
  row.append(make("span", "education-years", entry.years));
  educationList.append(row);
});

// Technology board: brand marks come from Simple Icons, with text fallbacks.
const iconSlugs = {
  Python: "python", C: "c", Java: "openjdk", JavaScript: "javascript", TypeScript: "typescript",
  HTML: "html5", CSS: "css3", JSON: "json", FastAPI: "fastapi", React: "react", Flutter: "flutter",
  "Android Studio": "androidstudio", "Node.js": "nodedotjs", PostgreSQL: "postgresql", Firebase: "firebase",
  Supabase: "supabase", MinIO: "minio", "VS Code": "visualstudiocode", Git: "git", GitHub: "github",
  GitLab: "gitlab", Kubernetes: "kubernetes", Docker: "docker", "Packet Tracer": "cisco",
  VirtualBox: "virtualbox", VMware: "vmware", GNS3: "gns3"
};
const iconColors = {
  Python: "3776AB", C: "A8B9CC", Java: "E76F00", JavaScript: "F7DF1E", TypeScript: "3178C6",
  HTML: "E34F26", CSS: "1572B6", JSON: "FFFFFF", FastAPI: "009688", React: "61DAFB", Flutter: "02569B",
  "Android Studio": "3DDC84", "Node.js": "5FA04E", PostgreSQL: "4169E1", Firebase: "FFCA28", Supabase: "3FCF8E",
  MinIO: "C72E49", "VS Code": "007ACC", Git: "F05032", GitHub: "FFFFFF", GitLab: "FC6D26",
  Kubernetes: "326CE5", Docker: "2496ED", "Packet Tracer": "1BA0D7", VirtualBox: "183A61", VMware: "607078", GNS3: "4A9B3F"
};
const techStack = document.querySelector("#tech-stack");
const techColumns = {
  left: make("div", "tech-stack-column"),
  right: make("div", "tech-stack-column")
};
data.techStack.forEach((group) => {
  const card = make("section", "stack-category");
  card.append(make("h4", "stack-category-title", group.title));
  const items = make("div", "stack-items");
  group.items.forEach((name) => {
    const item = make("div", "stack-item");
    item.title = name;
    item.setAttribute("aria-label", name);
    const logo = make("span", "stack-logo");
    logo.setAttribute("aria-hidden", "true");
    const slug = iconSlugs[name];
    if (slug) {
      const image = make("img", "stack-logo-image");
      image.src = `https://cdn.simpleicons.org/${slug}/${iconColors[name] || "FFFFFF"}`;
      image.alt = "";
      image.loading = "lazy";
      image.onerror = () => {
        image.remove();
        logo.append(make("span", "stack-logo-fallback", name === "Packet Tracer" ? "PT" : name.slice(0, 2).toUpperCase()));
      };
      logo.append(image);
    } else {
      logo.append(make("span", "stack-logo-fallback", name));
    }
    item.append(logo, make("span", "stack-name", name));
    items.append(item);
  });
  card.append(items);
  techColumns[group.column].append(card);
});
techStack.append(techColumns.left, techColumns.right);

// Small pointer-driven 3D tilt; keyboard and reduced-motion users get a static card.
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".stack-category").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

// Theme switch remembers the visitor's choice on this device.
const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
}
updateThemeButton();
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  updateThemeButton();
});

// Mobile navigation closes after a visitor picks a section.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("open");
}));

// Keep the footer year current without needing a yearly edit.
document.querySelector("#current-year").textContent = new Date().getFullYear();

// Reveal content as it enters the viewport; show everything if motion is reduced.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  document.querySelectorAll(".section-heading, .about-story, .interest-card, .interest-area-card, .project-card, .experience-item, .education-item").forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-index", index % 4);
    revealObserver.observe(element);
  });
}
