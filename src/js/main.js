/**
 * Renders the content from data.js and runs the window chrome:
 * the panel clock, the sidebar's active row and the project filter.
 */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function tagList(items) {
  const list = el("div", "tags");
  items.forEach((item) => list.appendChild(el("span", "tag", item)));
  return list;
}

function icon(classes) {
  const node = el("i", classes);
  node.setAttribute("aria-hidden", "true");
  return node;
}

/* ----- Experience: expander rows ----- */

function renderExperience() {
  const container = document.getElementById("experience-list");
  if (!container) return;

  EXPERIENCE.forEach((job, index) => {
    const details = el("details", "expander");
    if (index === 0) details.open = true;

    const summary = el("summary", "row");
    const text = el("span", "row-text");
    text.appendChild(el("span", "row-title", job.title));
    text.appendChild(el("span", "row-subtitle", job.company));
    summary.appendChild(text);
    summary.appendChild(el("span", "row-period", job.period));
    summary.appendChild(icon("fas fa-chevron-down chevron"));
    details.appendChild(summary);

    const body = el("div", "expander-body");
    body.appendChild(el("p", "", job.description));
    const list = el("ul");
    job.responsibilities.forEach((line) => list.appendChild(el("li", "", line)));
    body.appendChild(list);
    body.appendChild(tagList(job.technologies));
    details.appendChild(body);

    container.appendChild(details);
  });
}

/* ----- Projects: cards and filter ----- */

function projectCard(project) {
  const card = el("article", "card");

  const cover = el("div", "card-cover");
  if (project.image) {
    const img = el("img");
    img.src = project.image;
    img.alt = project.title + " screenshot";
    img.loading = "lazy";
    cover.appendChild(img);
  } else {
    cover.appendChild(el("div", "card-cover-label", project.title));
  }
  card.appendChild(cover);

  const body = el("div", "card-body");
  body.appendChild(el("h3", "card-title", project.title));
  body.appendChild(el("p", "card-desc", project.description));
  body.appendChild(tagList(project.technologies));

  const actions = el("div", "card-actions");
  const links = [
    [project.sourceLink, "fab fa-github", "Source"],
    [project.liveLink, "fas fa-arrow-up-right-from-square", "Open site"],
  ];
  links.forEach(([href, iconClasses, label]) => {
    if (!href) return;
    const link = el("a", "button small");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.appendChild(icon(iconClasses));
    link.appendChild(document.createTextNode(label));
    actions.appendChild(link);
  });
  if (actions.children.length) body.appendChild(actions);

  card.appendChild(body);
  return card;
}

function renderProjects(filter) {
  const container = document.getElementById("project-list");
  if (!container) return;

  container.textContent = "";
  const shown = PROJECTS.filter((p) => filter === "all" || p.category === filter);
  if (shown.length === 0) {
    container.appendChild(el("p", "empty", "No projects in this group."));
    return;
  }
  shown.forEach((project) => container.appendChild(projectCard(project)));
}

function initProjectFilter() {
  const buttons = document.querySelectorAll("#project-filters .toggle");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((other) => {
        other.classList.toggle("active", other === button);
        other.setAttribute("aria-pressed", String(other === button));
      });
      renderProjects(button.dataset.filter);
    });
  });
}

/* ----- Skills ----- */

function renderSkills() {
  const container = document.getElementById("skill-list");
  if (!container) return;

  SKILLS.forEach((group) => {
    const row = el("div", "row skill-row");
    row.appendChild(el("span", "row-title", group.name));
    row.appendChild(tagList(group.items));
    container.appendChild(row);
  });
}

/* ----- Panel clock ----- */

function initClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const tick = () => {
    const now = new Date();
    const date = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    clock.textContent = date + "  " + time;
  };
  tick();
  setInterval(tick, 15000);
}

/* ----- Sidebar: active row and window title follow the scroll ----- */

function initNavigation() {
  const content = document.getElementById("content");
  const title = document.getElementById("page-title");
  const rows = Array.from(document.querySelectorAll(".nav-row"));
  const sections = rows.map((row) => document.querySelector(row.getAttribute("href")));

  function setActive(index) {
    rows.forEach((row, i) => {
      row.classList.toggle("active", i === index);
      if (i === index) row.setAttribute("aria-current", "true");
      else row.removeAttribute("aria-current");
    });
    title.textContent = rows[index].dataset.title;
  }

  function onScroll() {
    // The last section can be too short to reach the top of the pane.
    if (content.scrollTop + content.clientHeight >= content.scrollHeight - 4) {
      setActive(sections.length - 1);
      return;
    }
    const line = content.getBoundingClientRect().top + content.clientHeight * 0.3;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) current = i;
    });
    setActive(current);
  }

  content.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderExperience();
  renderProjects("all");
  initProjectFilter();
  renderSkills();
  initClock();
  initNavigation();
});
