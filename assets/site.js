(() => {
  "use strict";

  const content = window.PORTFOLIO;
  const page = document.body.dataset.page;
  const escape = (value = "") => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon: '<path d="M20.5 13.2A8.5 8.5 0 0 1 10.8 3.5a8.5 8.5 0 1 0 9.7 9.7Z"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
    github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-6a4.5 4.5 0 0 0-1.2-3.1A4 4 0 0 0 18.7 3S17.5 2.7 15 4a11 11 0 0 0-6 0C6.5 2.7 5.3 3 5.3 3a4 4 0 0 0-.1 2.9A4.5 4.5 0 0 0 4 9c0 4.5 3 5.7 6 6a3.5 3.5 0 0 0-1 3v4"/>',
    pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    paper: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8m-8 4h5"/>',
    book: '<path d="M12 5v16m0-16C9 2 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-7-2-10 1Z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12c5 4 13 4 18 0m-9 1v4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    brain: '<path d="M12 4a3 3 0 0 0-5-1 4 4 0 0 0-3 6 4 4 0 0 0 0 7 4 4 0 0 0 4 5 4 4 0 0 0 4-2m0-15a3 3 0 0 1 5-1 4 4 0 0 1 3 6 4 4 0 0 1 0 7 4 4 0 0 1-4 5 4 4 0 0 1-4-2Zm0 0v15M7 7c3 0 3 4 1 5m9-5c-3 0-3 4-1 5M7 17c0-2 2-3 5-3m5 3c0-2-2-3-5-3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6Z"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.grid}</svg>`;

  // Reject executable schemes; allow local links under either a user or project site.
  const safeUrl = value => {
    if (!value || typeof value !== "string") return "";
    const url = value.trim();
    if (!url || /[\u0000-\u0020\u007f]/.test(url) || url.startsWith("//") || url.includes("\\")) return "";
    if (/^[a-z][a-z\d+.-]*:/i.test(url) && !/^https?:\/\//i.test(url)) return "";
    return url;
  };
  const link = (label, destination, className = "text-link", symbol = "arrow") => {
    const url = safeUrl(destination);
    return url ? `<a class="${className}" href="${escape(url)}">${escape(label)}${icon(symbol)}</a>` : "";
  };
  const entryLinks = links => (links || []).map(item => link(item.label, item.url)).join("");
  const tags = values => (values || []).length ? `<div class="tags">${values.map(value => `<span>${escape(value)}</span>`).join("")}</div>` : "";
  const navigation = [
    ["about", "About Me", "index.html"],
    ["publications", "Publications", "publications.html"],
    ["experience", "Work Experience", "experience.html"],
    ["modeling", "Modeling", "modeling.html"]
  ];

  document.getElementById("site-header").innerHTML = `
    <div class="header-inner">
      <a class="identity" href="index.html" aria-label="${escape(content.name)} — home">
        <span class="monogram">${escape(content.initials)}<span>.</span></span>
        <span class="identity-name">${escape(content.name)}</span>
      </a>
      <div class="header-controls">
        <nav class="navigation" aria-label="Main navigation">
          ${navigation.map(([key, label, url]) => `<a href="${url}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>
        <button class="theme-toggle" type="button" aria-label="Dark mode" aria-pressed="false">
          <span class="theme-sun">${icon("sun")}</span><span class="theme-moon">${icon("moon")}</span>
        </button>
      </div>
    </div>`;

  const themeToggle = document.querySelector(".theme-toggle");
  function updateThemeToggle() {
    const dark = window.portfolioTheme.isDark();
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  themeToggle.addEventListener("click", () => window.portfolioTheme.toggle());
  window.addEventListener("portfolio:theme-change", updateThemeToggle);
  updateThemeToggle();

  document.getElementById("site-footer").innerHTML = `
    <div class="footer-inner"><span>© ${new Date().getFullYear()} ${escape(content.name)}</span>
    <span class="footer-note">My path to Brain Computer Interfaces research</span>
    ${link("GitHub", content.github, "footer-link")}</div>`;

  const pageHeading = (eyebrow, title, description) => `<section class="page-heading"><div class="eyebrow"><span></span>${eyebrow}</div><h1>${title}</h1><p class="page-intro">${description}</p></section>`;
  const sectionLabel = (number, title, subtitle = "") => `<div class="section-label"><span class="section-number">${number}</span><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div>`;
  const empty = (symbol, title, description) => `<div class="empty-state"><span class="empty-icon">${icon(symbol)}</span><div><h3>${title}</h3><p>${description}</p></div></div>`;

  function aboutPage() {
    const email = content.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email) ? `<a class="profile-link" href="mailto:${escape(content.email)}">${icon("mail")}<span>Email</span>${icon("arrow")}</a>` : "";
    return `
      ${pageHeading("A little introduction", `Hello, I’m ${escape(content.name.split(" ")[0])}<span class='title-period'>.</span>`, escape(content.about.introduction))}
      <div class="about-layout">
        <aside class="profile-card" aria-label="Profile and links">
          <div class="portrait-wrap"><img class="portrait" src="${escape(safeUrl(content.photo))}" alt="${escape(content.photoAlt)}" width="509" height="652" fetchpriority="high"></div>
          <div class="profile-details"><h2>${escape(content.name)}</h2><p>${escape(content.tagline)}</p>
          ${content.location ? `<p class="location">${icon("pin")}${escape(content.location)}</p>` : ""}
          <div class="profile-links">
            ${email}
            ${safeUrl(content.linkedin) ? `<a class="profile-link" href="${escape(safeUrl(content.linkedin))}">${icon("linkedin")}<span>LinkedIn</span>${icon("arrow")}</a>` : ""}
            ${safeUrl(content.github) ? `<a class="profile-link" href="${escape(safeUrl(content.github))}">${icon("github")}<span>GitHub</span>${icon("arrow")}</a>` : ""}
            ${safeUrl(content.scholar) ? `<a class="profile-link" href="${escape(safeUrl(content.scholar))}">${icon("book")}<span>Google Scholar</span>${icon("arrow")}</a>` : ""}
            ${safeUrl(content.cv) ? `<a class="profile-link" href="${escape(safeUrl(content.cv))}">${icon("paper")}<span>Curriculum vitae</span>${icon("arrow")}</a>` : ""}
          </div></div>
        </aside>
        <div class="about-content">
          <section class="background-section">${sectionLabel("01", "Background & experience")}
            <div class="prose">${content.about.background.map(paragraph => `<p>${escape(paragraph)}</p>`).join("")}</div>
            ${link("Explore my experience", "experience.html", "text-link", "right")}
          </section>
          <section class="interests-section">${sectionLabel("02", "Current research interests")}
            <p class="section-intro">${escape(content.about.interestsIntroduction)}</p>
            ${content.about.interests.length ? `<div class="interest-list">${content.about.interests.map((interest, index) => `<article class="interest"><span class="interest-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${escape(interest.title)}</h3><p>${escape(interest.description)}</p></div></article>`).join("")}</div>` : `<div class="research-note">${icon("compass")}<p>Research questions, methods, and future directions.<br><span>More to come.</span></p></div>`}
          </section>
        </div>
      </div>
      <section class="explore-section" aria-labelledby="explore-title"><div class="explore-heading"><span class="eyebrow">Explore the rest</span><h2 id="explore-title">A closer look.</h2></div><div class="explore-grid">
        <a class="explore-card" href="publications.html"><span class="card-icon">${icon("book")}</span><h3>Publications & projects</h3><p>Papers, questions, and past research.</p><span class="card-arrow">${icon("arrow")}</span></a>
        <a class="explore-card" href="experience.html"><span class="card-icon">${icon("briefcase")}</span><h3>Work experience</h3><p>The roles and experiences along the way.</p><span class="card-arrow">${icon("arrow")}</span></a>
        <a class="explore-card" href="modeling.html"><span class="card-icon">${icon("grid")}</span><h3>Modeling & tools</h3><p>A space for interactive ideas and applications.</p><span class="card-arrow">${icon("arrow")}</span></a>
      </div></section>`;
  }

  function publicationsPage() {
    return `${pageHeading("Research & exploration", "Publications & projects<span class='title-period'>.</span>", "A collection of publications, education, and previous research projects.")}
      <div class="section-jumps"><a href="#publications">Publications ${icon("right")}</a><a href="#education">Education ${icon("right")}</a><a href="#projects">Research projects ${icon("right")}</a></div>
      <section id="publications" class="collection-section">${sectionLabel("01", "Publications")}
        ${content.publications.length ? `<div class="entry-list">${content.publications.map(item => `<article class="publication-entry"><div class="entry-date">${escape(item.year)}</div><div class="entry-body"><h3>${escape(item.title)}</h3><p class="authors">${escape(item.authors)}</p><p class="venue">${escape(item.venue)}</p>${item.description ? `<p>${escape(item.description)}</p>` : ""}<div class="entry-links">${entryLinks(item.links)}</div></div></article>`).join("")}</div>` : empty("paper", "Publications coming soon", "Publication details and links to papers will be added here.")}
      </section>
      <section id="education" class="collection-section">${sectionLabel("02", "Education")}
        <div class="entry-list">${content.education.map(item => `<article class="publication-entry"><div class="entry-date">${escape(item.period)}<span>${escape(item.location)}</span></div><div class="entry-body"><h3>${escape(item.institution)}</h3>${item.cgpa ? `<p class="organization">CGPA of ${escape(item.cgpa)}</p>` : ""}<ul class="highlights"><li>${escape(item.degree)}</li><li>Awards:<ul>${item.awards.map(award => `<li>${escape(award)}</li>`).join("")}</ul></li></ul></div></article>`).join("")}</div>
      </section>
      <section id="projects" class="collection-section">${sectionLabel("03", "Previous research projects")}
        ${content.projects.length ? `<div class="project-grid">${content.projects.map(item => `<article class="project-card"><div class="entry-meta">${escape(item.period)}</div><h3>${escape(item.title)}</h3><p class="organization">${escape(item.organization)}</p><p>${escape(item.description)}</p>${tags(item.tags)}<div class="entry-links">${entryLinks(item.links)}</div></article>`).join("")}</div>` : empty("book", "Research projects coming soon", "Past projects, research questions, and my contributions will be shared here.")}
      </section>`;
  }

  function experiencePage() {
    const organizationLogo = item => `<span class="organization-logo" aria-hidden="true">${safeUrl(item.logo) ? `<img src="${escape(safeUrl(item.logo))}" alt="" width="40" height="40" loading="lazy" decoding="async">` : escape(item.logoInitials || item.organization.split(/\s+/).slice(0, 2).map(word => word[0]).join(""))}</span>`;
    return `${pageHeading("The path so far", "Work experience<span class='title-period'>.</span>", "An overview of my professional and research experience, and the contributions I’ve made along the way.")}
      <section class="collection-section first-section">${sectionLabel("01", "Experience")}
        ${content.experience.length ? `<div class="timeline">${content.experience.map(item => `<article class="experience-entry"><div class="experience-meta">${organizationLogo(item)}<div class="entry-date">${escape(item.period)}${item.location ? `<span>${escape(item.location)}</span>` : ""}</div></div><div class="entry-body"><h3>${escape(item.role)}</h3><p class="organization">${escape(item.organization)}${item.employmentType ? ` · ${escape(item.employmentType)}` : ""}</p>${item.description ? `<p>${escape(item.description)}</p>` : ""}${item.highlights?.length ? `<ul class="highlights">${item.highlights.map(text => `<li>${escape(text)}</li>`).join("")}</ul>` : ""}<div class="entry-links">${entryLinks(item.links)}</div></div></article>`).join("")}</div>` : empty("briefcase", "Experience details coming soon", "My previous roles, organizations, and work and research contributions will be listed here.")}
      </section>
      <div class="bottom-link"><p>For more about the research behind the roles.</p>${link("View publications & projects", "publications.html", "text-link", "right")}</div>`;
  }

  function modelingPage() {
    return `${pageHeading("Ideas you can interact with", "Modeling & tools<span class='title-period'>.</span>", "A home for interactive applications, visualizations, and modeling tools. Explore the collection as it grows.")}
      <section class="collection-section first-section">${sectionLabel("01", "Tool collection")}
        <div class="tool-list">${content.tools.map((tool, index) => {
          const url = safeUrl(tool.url);
          return `<article class="tool-card${url ? " is-live" : ""}"><div class="tool-art" aria-hidden="true"><div class="tool-art-grid"></div>${icon(tool.icon)}</div><div class="tool-copy"><div class="tool-topline"><span class="eyebrow">${escape(tool.category || "Interactive tool")}</span><span class="status${url ? " live" : ""}"><span></span>${escape(url ? (tool.status === "Coming soon" ? "Available" : tool.status || "Available") : "Coming soon")}</span></div><h3>${escape(tool.title)}</h3><p>${escape(tool.description)}</p>${tags(tool.tags)}${url ? link("Open tool", url, "button-link") : '<span class="tool-pending">Application link to be added</span>'}</div><span class="tool-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span></article>`;
        }).join("") || empty("grid", "Tools coming soon", "Interactive applications and modeling tools will be added here.")}</div>
      </section>
      <aside class="collection-note">${icon("compass")}<p><strong>A growing collection.</strong> This page will evolve as new tools and applications are added.</p></aside>`;
  }

  const renderers = { about: aboutPage, publications: publicationsPage, experience: experiencePage, modeling: modelingPage };
  document.getElementById("main").innerHTML = (renderers[page] || aboutPage)();
})();
