/* ============================================================
   RENDER ENGINE
   Reads everything from data/data.js and paints the page.
   Re-run render(lang) whenever the language toggle changes.
   ============================================================ */

let currentLang = "en";

function t(field) {
  // field can be {en, fr} or a plain string
  if (field == null) return null;
  if (typeof field === "string") return field;
  return field[currentLang] || field.en || "";
}

function el(tag, className, html) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html != null) e.innerHTML = html;
  return e;
}

function statusBadge(status) {
  const label = STATUS_LABELS[status] ? t(STATUS_LABELS[status]) : status;
  return `<span class="badge badge-${status}">${label}</span>`;
}

// function levelBadge(levelKey) {
  // const label = SKILL_LEVEL_LABELS[levelKey] ? t(SKILL_LEVEL_LABELS[levelKey]) : levelKey;
  //return `<span class="badge-level">${label}</span>`;
//}

/* ---------- HERO ---------- */
function renderHero() {
  document.getElementById("heroName").textContent = SITE.name;
  document.getElementById("heroTagline").textContent = t(SITE.tagline);
  document.getElementById("heroValue").textContent = t(SITE.valueProp);
  document.getElementById("heroPfe").textContent = t(SITE.pfeObjective);
  document.getElementById("heroGithub").href = SITE.github;
  document.getElementById("heroCv").href = currentLang === "fr" ? SITE.cv_fr : SITE.cv_en;
}

/* ---------- ABOUT ---------- */
function renderAbout() {
  const wrap = document.getElementById("aboutText");
  wrap.innerHTML = "";
  SITE.about[currentLang].forEach(p => wrap.appendChild(el("p", null, p)));
}

/* ---------- CURRENT FOCUS ---------- */
function renderFocus() {
  const grid = document.getElementById("focusGrid");
  grid.innerHTML = "";
  SITE.currentFocus.forEach(item => {
    const card = el("div", "focus-item");
    card.innerHTML = `<span>${t(item)}</span>${statusBadge(item.status)}`;
    grid.appendChild(card);
  });
}

/* ---------- SKILLS ---------- */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";
  SITE.skills.forEach(cat => {
    const card = el("div", "skill-card");
    card.appendChild(el("h3", null, t(cat.category)));
    cat.items.forEach(item => {
      const row = el("div", "skill-row");
       row.innerHTML = `<span class="skill-name">${item.name}`;
      card.appendChild(row);
    });
    grid.appendChild(card);
  });
}

/* ---------- PROJECTS ---------- */
let activeProjectFilter = "all";

function projectAngleLine(tag, value) {
  if (!value) return "";
  return `<div class="angle-line"><span class="angle-tag">${tag}</span>${t(value)}</div>`;
}

function projectLinks(links) {
  const parts = [];
  parts.push(links.github ? `<a href="${links.github}" target="_blank" rel="noopener">GitHub</a>` : `<span class="disabled">GitHub</span>`);
  parts.push(links.caseStudy ? `<a href="${links.caseStudy}" target="_blank" rel="noopener">${currentLang === "fr" ? "Étude de cas" : "Case study"}</a>` : `<span class="disabled">${currentLang === "fr" ? "Étude de cas" : "Case study"}</span>`);
  parts.push(links.demo ? `<a href="${links.demo}" target="_blank" rel="noopener">Demo</a>` : `<span class="disabled">Demo</span>`);
  return parts.join("");
}

function renderProjectFilters() {
  const bar = document.getElementById("projectFilters");
  bar.innerHTML = "";
  const statuses = ["all", "completed", "in_progress", "planned"];
  statuses.forEach(s => {
    const btn = el("button", "filter-btn" + (activeProjectFilter === s ? " active" : ""));
    btn.textContent = s === "all"
      ? (currentLang === "fr" ? "Tout" : "All")
      : t(STATUS_LABELS[s]);
    btn.onclick = () => { activeProjectFilter = s; renderProjects(); renderProjectFilters(); };
    bar.appendChild(btn);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  const list = SITE.projects.filter(p => activeProjectFilter === "all" || p.status === activeProjectFilter);
  list.forEach(p => {
    const card = el("div", "card" + (p.flagship ? " flagship" : ""));
    card.innerHTML = `
      <div class="card-top">
        <h3 class="card-title">${p.flagship ? "★ " : ""}${p.title}</h3>
        ${statusBadge(p.status)}
      </div>
      <p class="card-desc">${t(p.description)}</p>
      <div class="card-angles">
        ${projectAngleLine("CYBER", p.cyberAngle)}
        ${projectAngleLine("AI", p.aiAngle)}
        ${projectAngleLine("IAM/GRC", p.iamAngle)}
      </div>
      <div class="tool-chips">${p.tools.map(tool => `<span class="chip">${tool}</span>`).join("")}</div>
      ${p.note ? `<div class="card-note">${t(p.note)}</div>` : ""}
      <div class="card-links">${projectLinks(p.links)}</div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- LABS ---------- */
function renderLabs() {
  const grid = document.getElementById("labsGrid");
  grid.innerHTML = "";
  SITE.labs.forEach(lab => {
    const card = el("div", "card");
    card.innerHTML = `
      <div class="card-top">
        <h3 class="card-title">${lab.title}</h3>
        <span class="badge-level">${lab.level}</span>
      </div>
      <div class="card-meta"><span>${lab.skillArea}</span><span>·</span><span>${lab.date}</span></div>
      <div class="tool-chips">${lab.tools.map(tool => `<span class="chip">${tool}</span>`).join("")}</div>
      <div class="card-links">
        ${lab.reportLink ? `<a href="${lab.reportLink}" target="_blank" rel="noopener">${currentLang === "fr" ? "Rapport" : "Report"}</a>` : `<span class="disabled">${currentLang === "fr" ? "Rapport" : "Report"}</span>`}
        ${lab.githubLink ? `<a href="${lab.githubLink}" target="_blank" rel="noopener">GitHub</a>` : `<span class="disabled">GitHub</span>`}
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- CTF ---------- */
function renderCtf() {
  const grid = document.getElementById("ctfGrid");
  grid.innerHTML = "";
  SITE.ctf.forEach(c => {
    const card = el("div", "card");
    card.innerHTML = `
      <div class="card-top">
        <h3 class="card-title">${c.challenge}</h3>
        <span class="badge-level">${c.difficulty}</span>
      </div>
      <div class="card-meta"><span>${c.platform}</span><span>·</span><span>${c.category}</span></div>
      <p class="card-desc">${t(c.concept)}</p>
      <div class="card-links">
        ${c.writeupLink ? `<a href="${c.writeupLink}" target="_blank" rel="noopener">${currentLang === "fr" ? "Write-up" : "Write-up"}</a>` : `<span class="disabled">Write-up</span>`}
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- CERTIFICATIONS ---------- */
function renderCertifications() {
  const wrap = document.getElementById("certColumns");
  wrap.innerHTML = "";
  const groups = [
    // { key: "completed", label: { en: "Completed", fr: "Terminées" } },
    { key: "in_progress", label: { en: "In Progress", fr: "En cours" } },
    // { key: "planned", label: { en: "Planned", fr: "Planifiées" } }
  ];
  groups.forEach(g => {
    const col = el("div", "cert-col");
    col.appendChild(el("h3", null, t(g.label)));
    const items = SITE.certifications[g.key];
    if (!items || items.length === 0) {
      col.appendChild(el("div", "cert-empty", currentLang === "fr" ? "Aucune pour l'instant." : "None yet."));
    } else {
      items.forEach(c => {
        const item = el("div", "cert-item");
        item.innerHTML = `<span class="cert-name">${c.name}</span><span class="cert-meta">${c.provider} · ${c.eta}</span>`;
        col.appendChild(item);
      });
    }
    wrap.appendChild(col);
  });
}

/* ---------- ROADMAP ---------- */
function renderRoadmap() {
  const wrap = document.getElementById("roadmapList");
  if (!wrap || !SITE.roadmap) return;

  wrap.innerHTML = "";
  SITE.roadmap.forEach(r => {
    const row = el("div", "roadmap-row");
    row.innerHTML = `<div class="roadmap-year">${r.year}</div><div class="roadmap-text">${t(r.text || r)}</div>`;
    wrap.appendChild(row);
  });
}

/* ---------- EXPERIENCE ---------- */
function renderExperience() {
  const wrap = document.getElementById("experienceList");
  if (!wrap || !SITE.experience) return;

  wrap.innerHTML = "";

  SITE.experience.forEach(e => {
    const item = el("div", "exp-item");
    const bullets = e.bullets?.[currentLang] || e.bullets?.en || [];

    item.innerHTML = `
      <!-- h3 class="exp-role">${t(e.role)} ${statusBadge(e.status)}</h3 -->
      <div class="exp-org">${e.org} · ${e.period}</div>
      <ul>${bullets.map(b => `<li>${b}</li>`).join("")}</ul>
    `;

    wrap.appendChild(item);
  });
}

/* ---------- BLOG ---------- */
function renderBlog() {
  const grid = document.getElementById("blogGrid");
  if (!grid || !SITE.blogPlaceholders) return;

  grid.innerHTML = "";
  SITE.blogPlaceholders.forEach(b => {
    const card = el("div", "blog-card");
    card.innerHTML = `${t(b)} ${statusBadge(b.status)}`;
    grid.appendChild(card);
  });
}

/* ---------- CONTACT ---------- */
function renderContact() {
  document.getElementById("contactPfe").textContent = t(SITE.pfeObjective);
  document.getElementById("contactLocation").textContent = SITE.location;
  const emailEl = document.getElementById("contactEmail");
  emailEl.textContent = SITE.email;
  emailEl.href = SITE.email.startsWith("[") ? "#" : `mailto:${SITE.email}`;
  document.getElementById("contactLinkedin").href = SITE.linkedin;
  document.getElementById("contactLinkedin").textContent = "LinkedIn";
  document.getElementById("contactGithub").href = SITE.github;
  document.getElementById("contactGithub").textContent = "GitHub";
  document.getElementById("contactCv").href = currentLang === "fr" ? SITE.cv_fr : SITE.cv_en;
}

/* ---------- STATIC TEXT (data-en / data-fr attributes) ---------- */
function renderStaticText() {
  document.querySelectorAll("[data-en]").forEach(node => {
    const val = node.getAttribute(`data-${currentLang}`);
    if (val != null) node.textContent = val;
  });
  document.documentElement.lang = currentLang;
}

/* ---------- FOOTER ---------- */
function renderFooter() {
  document.getElementById("footerYear").textContent = new Date().getFullYear();
}

/* ---------- MASTER RENDER ---------- */
function renderAll() {
  renderStaticText();
  renderHero();
  renderAbout();
  renderFocus();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderLabs();
  renderCtf();
  renderCertifications();

  // Only call these if the sections exist in HTML
  if (document.getElementById("roadmapList")) renderRoadmap();
  if (document.getElementById("experienceList")) renderExperience();
  if (document.getElementById("blogGrid")) renderBlog();

  renderContact();
  renderFooter();
}

function setLang(lang) {
  currentLang = lang;
  document.getElementById("langEn").classList.toggle("active", lang === "en");
  document.getElementById("langFr").classList.toggle("active", lang === "fr");
  renderAll();
}

/* ---------- MOBILE NAV ---------- */
document.getElementById("navToggle").addEventListener("click", () => {
  const nav = document.getElementById("navLinks");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("navToggle").setAttribute("aria-expanded", isOpen);
});
document.getElementById("navLinks").addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    document.getElementById("navLinks").classList.remove("open");
  }
});

renderAll();
