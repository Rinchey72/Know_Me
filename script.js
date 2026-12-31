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

// Skill groups and their simple text tags
const skillsGrid = document.querySelector("#skills-grid");
data.skills.forEach((group) => {
  const section = make("section", "skill-group");
  section.append(make("h3", "", group.title));
  const tags = make("div", "tags");
  group.items.forEach((skill) => tags.append(make("span", "tag", skill)));
  section.append(tags);
  skillsGrid.append(section);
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
  document.querySelectorAll(".section-heading, .about-story, .interest-card, .skill-group, .project-card, .experience-item, .education-item").forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-index", index % 4);
    revealObserver.observe(element);
  });
}
