/* =========================================================================
   USER_DATA — THE ONLY PLACE YOU SHOULD NEED TO EDIT
   =========================================================================
   Everything rendered on the page (hero, terminal intro, stats banner,
   about, education, experience timeline, project grid, skills matrix,
   even the ticker strip) is built from this single object. Nothing below
   "RENDER LOGIC" hardcodes content.

   HOW TO ADD THINGS LATER
   -------------------------------------------------------------------------
   • New job / experience     -> push a new object into USER_DATA.experience.
   • New project card         -> push into USER_DATA.projects. `tags` control
                                 the filter pills automatically. Optional
                                 `link` renders a "view source ↗" action.
   • New stat                 -> push { value, label, sub } into USER_DATA.stats.
                                 Numeric prefixes get an animated count-up.
   • New skill / category     -> push into USER_DATA.skills.
   • New education entry      -> push into USER_DATA.education.
   • Terminal intro lines     -> edit USER_DATA.terminalLines.
   • Words highlighted cyan in the About text -> USER_DATA.profile.highlightTerms.

   That's it — the DOM re-renders from whatever is in this object.
   ========================================================================= */

const USER_DATA = {
  profile: {
    name: "Aditya Lokesh",
    firstName: "Aditya",
    role: "Software & AI Engineer",
    tagline:
      "Full-stack builder. LLM/agentic systems. Low-level systems programmer. " +
      "I like owning problems end-to-end — from state machines to shipped product.",
    location: "Sydney, Australia",
    status: "open to internships & new grad roles",
    summary:
      "Penultimate-year Computer Engineering student combining top-tier algorithmic proficiency " +
      "(LeetCode 1908, Top 4%) with applied experience in full-stack engineering and Large " +
      "Language Models (LLMs). Proven ability to scope, build, and ship agentic workflows and " +
      "production-ready applications — from stateful LangGraph incident-resolution engines to " +
      "zero-dependency C++ systems. Passionate about owning the entire software development " +
      "lifecycle to build scalable systems that solve real-world customer problems.",
    // Terms in the summary that get highlighted in accent colour:
    highlightTerms: [
      "LeetCode 1908, Top 4%",
      "LLMs",
      "agentic workflows",
      "LangGraph",
      "zero-dependency C++",
    ],
    email: "adityalokeshaus@gmail.com",
    phone: "+61 410 901 807",
    links: {
      github: "https://github.com/rapidsymphony",
      linkedin: "https://www.linkedin.com/in/aditya-lokesh-au",
      leetcode: "https://leetcode.com/u/Flash0732",
    },
  },

  // Shown as animated `$ command` / output pairs inside the hero terminal.
  terminalLines: [
    { cmd: "whoami", output: "Aditya Lokesh — Software & AI Engineer" },
    { cmd: "cat status.txt", output: "Computer Engineering @ UNSW Sydney · AI/Systems concentration" },
    { cmd: "leetcode --rating", output: "1908 rated · Top 4% worldwide" },
    { cmd: "./run.sh --deploy", output: "✓ Building scalable, production-grade systems...", ok: true },
  ],

  // Headline metrics — numeric prefixes animate on scroll.
  stats: [
    { value: "1908", label: "LeetCode Rating", sub: "Top 4% Worldwide" },
    { value: "81.5", label: "UNSW WAM", sub: "Distinction" },
    { value: "9.15/10", label: "IIIT Chennai GPA", sub: "2nd Highest CGPA — Certificate of Merit" },
    { value: "5+", label: "Languages Shipped In", sub: "Python · TS · C/C++ · MIPS · SQL" },
  ],

  education: [
    {
      school: "University of New South Wales",
      degree: "B.E. (Honours) in Computer Engineering — Transfer",
      location: "Sydney, Australia",
      period: "Sep 2025 – Dec 2027 (Expected)",
      highlight: "WAM: 81.5 · Distinction",
      details:
        "Concentrations: Artificial Intelligence & Computer Systems. Current coursework: Agile SDLC, CI/CD & RESTful API Design, Low-Level Computing.",
    },
    {
      school: "IIIT Chennai",
      degree: "B.Tech. & M.Tech. in Computer Science",
      location: "Chennai, India",
      period: "Jul 2023 – Sep 2025",
      highlight: "GPA: 9.15/10.00",
      details:
        "Awarded Certificate of Merit for 2nd Highest CGPA. Concentrations: Computer Systems, Intelligence & Modeling/Simulations.",
    },
  ],

  experience: [
    {
      role: "AI Engineering Intern",
      org: "Venture Vertex",
      location: "Texas, USA (Remote)",
      period: "Dec 2025 – Feb 2026",
      bullets: [
        "Owned the end-to-end architecture of an Automated Incident Resolution Engine, leveraging LangGraph to design stateful control flows for complex decision logic.",
        "Integrated pre-trained Hugging Face transformer models to run sentiment analysis on incoming incident text, applying machine learning and NLP techniques to convert unstructured operational data into data-driven routing signals; after testing, ~70% of tickets were auto-resolved and 30% intelligently escalated.",
        "Optimized backend infrastructure to support large-scale application demands, directly contributing to low-latency, production-level data handling.",
      ],
      tags: ["AI/LLM", "LangGraph", "Backend"],
    },
    {
      role: "Team Member",
      org: "Unigotchi",
      location: "Sydney, Australia",
      period: "Feb 2026 – Apr 2026",
      bullets: [
        "Engineered the JavaScript backend for a state-driven university-student simulation, designing 27 RESTful API endpoints to decouple data-driven game logic (e.g., academic progress, stamina) from the client frontend.",
        "Drove test-driven development and continuous integration, authoring unit and integration tests in Jest to reach 98.7% test coverage and guarantee the reliability of API routing and core simulation mechanics.",
        "Navigated version control and integration within a 5-person agile team using GitLab, driving collaborative design and iterative feature deployment.",
      ],
      tags: ["Full-Stack", "TypeScript", "Testing"],
    },
    {
      role: "Team Member",
      org: "C++ Terminal Chess Game",
      location: "India",
      period: "Jul 2024 – Nov 2024",
      bullets: [
        "Developed a zero-dependency C++ application leveraging strict Object-Oriented Design principles to manage complex game states and inheritance.",
        "Implemented comprehensive move validation algorithms and edge-case detection logic for checkmate scenarios.",
        "Utilized efficient data structures to achieve O(1) board state access — a practical foundation in CS theory.",
      ],
      tags: ["Systems", "C++", "OOD"],
    },
  ],

  projects: [
    {
      title: "Automated Incident Resolution Engine",
      icon: "AI",
      meta: "Venture Vertex · LangGraph · Python",
      description: [
        "Stateful, LangGraph-driven control flow for autonomous incident triage and resolution.",
        "Optimized backend for low-latency, production-scale data handling.",
      ],
      tags: ["AI/LLM", "Backend", "LangGraph"],
      // link: "https://github.com/...",   // optional — renders a source link
    },
    {
      title: "Unigotchi",
      icon: "TS",
      meta: "Team of 5 · TypeScript · REST · Jest",
      description: [
        "State-driven university-life simulation with a decoupled REST API backend.",
        "TDD workflow with full unit + integration coverage via Jest.",
      ],
      tags: ["Full-Stack", "TypeScript", "Testing"],
    },
    {
      title: "C++ Terminal Chess Engine",
      icon: "C++",
      meta: "Zero-dependency · OOD · O(1) board access",
      description: [
        "Complete chess engine with checkmate/edge-case detection, built from scratch.",
        "Strict object-oriented design managing complex state and inheritance hierarchies.",
      ],
      tags: ["Systems", "C++", "OOD"],
    },
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "JavaScript", "TypeScript", "Node.js", "C", "C++", "SQL", "HTML/CSS", "MIPS Assembly"],
    },
    {
      category: "Frontend & Backend",
      items: ["React", "Express.js", "Flask", "REST APIs", "Django"],
    },
    {
      category: "AI & Data",
      items: ["LLM APIs", "Prompt Engineering", "Agentic Patterns", "LangGraph", "PostgreSQL", "SQLite"],
    },
    {
      category: "Practices & Tooling",
      items: ["Git", "GitLab", "CI/CD", "Code Review", "Jest", "Integration Testing", "Unix/Linux", "VS Code", "AntiGravity IDE"],
    },
  ],

  // Break Room game copy (the game itself lives in the SnakeGame class below).
  game: {
    title: "snake.exe",
    subtitle: "Eat data packets. Don't segfault into yourself.",
    gameOverTitle: "segmentation fault",
    gameOverSub: "core dumped — press run (or R) to try again",
  },

  // Companion bot ("unit-07") — the floating drone that follows the cursor.
  // Edit / add / remove lines freely; one is picked at random on hover,
  // click, and for the occasional unprompted quip.
  companion: {
    name: "unit-07",
    greeting: "unit-07 online. escorting visitor.",
    lines: [
      "Optimizing WAM levels...",
      "Locating hidden easter eggs...",
      "Warning: high concentration of clean code here.",
      "Scanning... zero frameworks detected. Impressive.",
      "This portfolio compiled on the first try. Allegedly.",
      "LeetCode rating rising. Please stand back.",
      "Fun fact: I run on requestAnimationFrame and vibes.",
      "Recruiter detected. Deploying charm subroutines.",
      "The snake in the break room? We don't talk about it.",
      "Latency: 0ms. Ego: minimal. Uptime: excellent.",
      "psst — try the break room. High score is beatable.",
      "All systems nominal. Except my fear of ad-blockers.",
    ],
    // Occasional unprompted quips: how often (ms). Set to 0 to disable.
    quipIntervalMs: 16000,
  },
};

/* =========================================================================
   RENDER LOGIC — reads USER_DATA above and builds the DOM.
   You shouldn't need to touch anything below this line to update content.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderHero();
  renderTerminal();
  renderTicker();
  renderStats();
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderFooterAndContact();

  initReveals();
  initScrollFX();
  initCursorGlow();
  initCardGlow();
  initMagnetic();

  initGame();
  initCompanion();
});

/* ---------- small helpers ------------------------------------------------ */

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

/* ---------- Nav ------------------------------------------------------------ */

function renderNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Hero -------------------------------------------------------------- */

function renderHero() {
  const { profile } = USER_DATA;
  const [first, ...rest] = profile.name.split(" ");

  document.getElementById("heroStatus").textContent = profile.status;
  document.getElementById("heroTitle").innerHTML =
    `${escapeHTML(first)} <span class="grad">${escapeHTML(rest.join(" "))}</span>`;
  document.getElementById("heroRole").innerHTML =
    `${escapeHTML(profile.role)}<span class="caret"></span>`;
  document.getElementById("heroTagline").textContent = profile.tagline;
  document.getElementById("heroEmailBtn").href = `mailto:${profile.email}`;

  // Social links
  const social = document.getElementById("heroSocial");
  const items = [
    { label: "github ↗", href: profile.links.github },
    { label: "linkedin ↗", href: profile.links.linkedin },
    { label: "leetcode ↗", href: profile.links.leetcode },
    { label: "email ↗", href: `mailto:${profile.email}` },
  ];
  social.innerHTML = "";
  items.forEach(({ label, href }) => {
    const a = el("a", null, escapeHTML(label));
    a.href = href;
    if (href.startsWith("http")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    social.appendChild(a);
  });
}

/* ---------- Terminal typing effect ---------------------------------------------- */

function renderTerminal() {
  const body = document.getElementById("terminalBody");
  const lines = USER_DATA.terminalLines;
  body.innerHTML = "";

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) {
      // leave a resting prompt + cursor at the end
      const row = el("div", "terminal__line");
      row.appendChild(el("span", "terminal__prompt", "$"));
      row.appendChild(el("span", "terminal__cursor"));
      body.appendChild(row);
      return;
    }

    const { cmd, output, ok } = lines[lineIndex];

    const row = el("div", "terminal__line");
    const prompt = el("span", "terminal__prompt", "$");
    const cmdSpan = el("span", "terminal__cmd");
    const cursor = el("span", "terminal__cursor");
    row.append(prompt, cmdSpan, cursor);
    body.appendChild(row);

    let charIndex = 0;
    const typeInterval = setInterval(() => {
      cmdSpan.textContent = cmd.slice(0, ++charIndex);
      if (charIndex >= cmd.length) {
        clearInterval(typeInterval);
        cursor.remove();

        const out = el("div", "terminal__output");
        out.innerHTML = ok ? `<span class="ok">${escapeHTML(output)}</span>` : escapeHTML(output);
        out.style.opacity = "0";
        body.appendChild(out);
        requestAnimationFrame(() => {
          out.style.transition = "opacity 0.4s";
          out.style.opacity = "1";
        });

        lineIndex++;
        setTimeout(typeLine, 420);
      }
    }, 26);
  }

  typeLine();
}

/* ---------- Ticker (built from all skills) ---------------------------------------- */

function renderTicker() {
  const track = document.getElementById("tickerTrack");
  const items = USER_DATA.skills.flatMap((c) => c.items);
  // duplicate once so the -50% translation loops seamlessly
  const half = items.map((s) => `<span>${escapeHTML(s)}</span>`).join("");
  track.innerHTML = half + half;
}

/* ---------- Stats (animated counters) ------------------------------------------------ */

function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = "";

  USER_DATA.stats.forEach(({ value, label, sub }, i) => {
    const card = el("div", "stat-card reveal");
    card.style.setProperty("--reveal-delay", `${i * 0.08}s`);
    card.innerHTML = `
      <div class="stat-card__value" data-value="${escapeHTML(value)}">${escapeHTML(value)}</div>
      <div class="stat-card__label">${escapeHTML(label)}</div>
      <div class="stat-card__sub">${escapeHTML(sub)}</div>
    `;
    grid.appendChild(card);
  });

  // Count-up animation when the grid first scrolls into view.
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        grid.querySelectorAll(".stat-card__value").forEach(animateCounter);
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(grid);
}

function animateCounter(node) {
  const raw = node.dataset.value;
  // Split into leading number + suffix ("9.15/10" -> 9.15 + "/10", "5+" -> 5 + "+")
  const match = raw.match(/^([\d,.]*\d)(.*)$/);
  if (!match) return;

  const target = parseFloat(match[1].replace(/,/g, ""));
  const suffix = match[2] || "";
  const decimals = (match[1].split(".")[1] || "").length;
  const duration = 1400;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
    node.textContent = (target * eased).toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(frame);
    else node.textContent = raw;
  }
  requestAnimationFrame(frame);
}

/* ---------- About + education ------------------------------------------------------- */

function renderAbout() {
  const { summary, highlightTerms = [] } = USER_DATA.profile;

  // Split off the first sentence as a lead line, highlight configured terms.
  const firstBreak = summary.indexOf(". ");
  const lead = firstBreak > -1 ? summary.slice(0, firstBreak + 1) : summary;
  const body = firstBreak > -1 ? summary.slice(firstBreak + 2) : "";

  const highlight = (text) => {
    let out = escapeHTML(text);
    highlightTerms.forEach((term) => {
      const esc = escapeHTML(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(esc, "g"), `<mark>${escapeHTML(term)}</mark>`);
    });
    return out;
  };

  document.getElementById("aboutText").innerHTML =
    `<p class="lead">${highlight(lead)}</p><p>${highlight(body)}</p>`;

  const list = document.getElementById("educationList");
  list.innerHTML = "";
  USER_DATA.education.forEach((edu, i) => {
    const card = el("div", "edu-card reveal");
    card.style.setProperty("--reveal-delay", `${i * 0.1}s`);
    card.innerHTML = `
      <div class="edu-card__school">${escapeHTML(edu.school)}</div>
      <div class="edu-card__degree">${escapeHTML(edu.degree)}</div>
      <div class="edu-card__meta">
        <span>${escapeHTML(edu.location)}</span>
        <span>${escapeHTML(edu.period)}</span>
      </div>
      <div class="edu-card__meta"><span class="edu-card__highlight">${escapeHTML(edu.highlight)}</span></div>
      <div class="edu-card__details">${escapeHTML(edu.details)}</div>
    `;
    list.appendChild(card);
  });
}

/* ---------- Experience timeline -------------------------------------------------------- */

function renderExperience() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";

  USER_DATA.experience.forEach((job, i) => {
    const item = el("div", "timeline-item reveal");
    item.style.setProperty("--reveal-delay", `${i * 0.08}s`);

    const bullets = job.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("");
    const tags = job.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("");

    item.innerHTML = `
      <div class="timeline-item__card">
        <div class="timeline-item__header">
          <span class="timeline-item__role">${escapeHTML(job.role)}</span>
          <span class="timeline-item__at">@</span>
          <span class="timeline-item__org">${escapeHTML(job.org)}</span>
        </div>
        <div class="timeline-item__meta">${escapeHTML(job.location)} · ${escapeHTML(job.period)}</div>
        <ul class="timeline-item__bullets">${bullets}</ul>
        <div class="timeline-item__tags">${tags}</div>
      </div>
    `;
    timeline.appendChild(item);
  });
}

/* ---------- Projects grid + filters ------------------------------------------------------- */

function renderProjects() {
  const filtersEl = document.getElementById("filters");
  const gridEl = document.getElementById("projectGrid");

  const allTags = ["All", ...new Set(USER_DATA.projects.flatMap((p) => p.tags))];

  filtersEl.innerHTML = "";
  allTags.forEach((tag, i) => {
    const pill = el("button", "filter-pill" + (i === 0 ? " active" : ""), escapeHTML(tag));
    pill.addEventListener("click", () => {
      filtersEl.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      paintProjects(tag);
    });
    filtersEl.appendChild(pill);
  });

  function paintProjects(activeTag) {
    gridEl.innerHTML = "";
    const projects =
      activeTag === "All"
        ? USER_DATA.projects
        : USER_DATA.projects.filter((p) => p.tags.includes(activeTag));

    projects.forEach((p, i) => {
      const card = el("div", "project-card");
      card.style.animationDelay = `${i * 0.07}s`;

      const desc = p.description.map((d) => `<li>${escapeHTML(d)}</li>`).join("");
      const tags = p.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("");
      const link = p.link
        ? `<a class="project-card__link" href="${escapeHTML(p.link)}" target="_blank" rel="noopener noreferrer">view source ↗</a>`
        : "";

      card.innerHTML = `
        <div class="project-card__top">
          <div>
            <div class="project-card__title">${escapeHTML(p.title)}</div>
            <div class="project-card__meta">${escapeHTML(p.meta)}</div>
          </div>
          <div class="project-card__icon">${escapeHTML(p.icon)}</div>
        </div>
        <ul class="project-card__desc">${desc}</ul>
        <div class="project-card__tags">${tags}</div>
        ${link}
      `;
      attachTilt(card);
      attachPointerGlow(card);
      gridEl.appendChild(card);
    });
  }

  paintProjects("All");
}

/* ---------- Skills matrix -------------------------------------------------------------------- */

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";
  USER_DATA.skills.forEach((cat, i) => {
    const card = el("div", "skill-card reveal");
    card.style.setProperty("--reveal-delay", `${i * 0.08}s`);
    const chips = cat.items.map((s) => `<span class="skill-chip">${escapeHTML(s)}</span>`).join("");
    card.innerHTML = `
      <div class="skill-card__title">${escapeHTML(cat.category)}</div>
      <div class="skill-card__list">${chips}</div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- Footer + contact ------------------------------------------------------------------ */

function renderFooterAndContact() {
  const { email, name } = USER_DATA.profile;
  const emailLink = document.getElementById("contactEmail");
  emailLink.href = `mailto:${email}`;
  emailLink.textContent = `Email ${name.split(" ")[0]} →`;

  document.getElementById("footerText").textContent =
    `© ${new Date().getFullYear()} ${name}. All rights reserved.`;
}

/* =========================================================================
   INTERACTION LAYER — reveals, scroll FX, glow, tilt, magnetic buttons.
   ========================================================================= */

function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((n) => observer.observe(n));
}

function initScrollFX() {
  const nav = document.getElementById("nav");
  const bar = document.getElementById("progressBar");
  const spyLinks = [...document.querySelectorAll(".nav__links a[data-spy]")];
  const sections = spyLinks
    .map((a) => document.getElementById(a.dataset.spy))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 24);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? `${(y / max) * 100}%` : "0%";

      // Scroll spy
      let current = null;
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.4) current = sec.id;
      });
      spyLinks.forEach((a) => a.classList.toggle("active", a.dataset.spy === current));

      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initCursorGlow() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const glow = document.getElementById("cursorGlow");
  document.body.classList.add("has-pointer");
  window.addEventListener(
    "pointermove",
    (e) => {
      glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
    },
    { passive: true }
  );
}

// Radial highlight that follows the pointer inside cards.
function attachPointerGlow(card) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

function initCardGlow() {
  document.querySelectorAll(".stat-card").forEach(attachPointerGlow);
}

// Subtle 3D tilt for project cards (desktop only).
function attachTilt(card) {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const MAX = 5; // degrees

  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${px * MAX}deg) rotateX(${-py * MAX}deg) translateY(-3px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}

// Magnetic pull on primary buttons.
function initMagnetic() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.3}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/* =========================================================================
   BREAK ROOM — SNAKE
   =========================================================================
   Vanilla JS + a single <canvas>. Fixed-timestep simulation with render
   interpolation, so movement stays buttery at any refresh rate. Zero
   dependencies, fully self-contained: nothing here touches the rest of
   the page, and the loop only runs while a round is active.
   ========================================================================= */

const GAME_CONFIG = {
  cols: 24,
  rows: 16,
  cell: 30,              // canvas units per cell (canvas is 720×480)
  baseStepMs: 150,       // starting ms per move
  minStepMs: 68,         // speed cap
  speedUpEvery: 4,       // foods per speed-up
  speedUpFactor: 0.93,   // step time multiplier per speed-up
  storageKey: "adi-snake-best",
};

class SnakeGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.cfg = GAME_CONFIG;

    // Crisp rendering on retina displays.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = this.cfg.cols * this.cfg.cell * dpr;
    canvas.height = this.cfg.rows * this.cfg.cell * dpr;
    this.ctx.scale(dpr, dpr);

    this.ui = {
      score: document.getElementById("gameScore"),
      best: document.getElementById("gameBest"),
      speed: document.getElementById("gameSpeed"),
      badge: document.getElementById("gameStatusBadge"),
      overlay: document.getElementById("gameOverlay"),
      overlayTitle: document.getElementById("overlayTitle"),
      overlaySub: document.getElementById("overlaySub"),
      startBtn: document.getElementById("gameStartBtn"),
    };

    this.best = Number(localStorage.getItem(this.cfg.storageKey) || 0);
    this.ui.best.textContent = this.best;

    this.state = "idle"; // idle | running | paused | over
    this.rafId = null;

    this.bindInput();
    this.resetWorld();
    this.drawFrame(1); // paint an initial board behind the overlay
  }

  /* ----- world state ----- */

  resetWorld() {
    const cx = Math.floor(this.cfg.cols / 3);
    const cy = Math.floor(this.cfg.rows / 2);
    this.snake = [
      { x: cx, y: cy },
      { x: cx - 1, y: cy },
      { x: cx - 2, y: cy },
    ];
    this.prevSnake = this.snake.map((s) => ({ ...s }));
    this.dir = { x: 1, y: 0 };
    this.inputQueue = [];
    this.score = 0;
    this.foodsEaten = 0;
    this.stepMs = this.cfg.baseStepMs;
    this.accumulator = 0;
    this.lastTime = 0;
    this.foodPulse = 0;
    this.spawnFood();
    this.updateHUD();
  }

  spawnFood() {
    const occupied = new Set(this.snake.map((s) => `${s.x},${s.y}`));
    let x, y;
    do {
      x = Math.floor(Math.random() * this.cfg.cols);
      y = Math.floor(Math.random() * this.cfg.rows);
    } while (occupied.has(`${x},${y}`));
    this.food = { x, y };
  }

  /* ----- input ----- */

  bindInput() {
    const DIRS = {
      arrowup: { x: 0, y: -1 }, w: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 }, d: { x: 1, y: 0 },
    };

    document.addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();

      if (key === "p" && (this.state === "running" || this.state === "paused")) {
        this.togglePause();
        return;
      }
      if (key === "r" && this.state !== "idle") {
        e.preventDefault();
        this.start();
        return;
      }

      const dir = DIRS[key];
      if (!dir) return;

      // Don't hijack arrows/WASD unless a round is in progress.
      if (this.state !== "running") return;
      e.preventDefault();
      this.queueDirection(dir);
    });

    // Touch D-pad
    const touchPad = document.getElementById("gameTouchControls");
    touchPad.querySelectorAll("button").forEach((btn) => {
      const map = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (this.state === "running") this.queueDirection(map[btn.dataset.dir]);
      });
    });

    // Swipe on canvas
    let touchStart = null;
    this.canvas.addEventListener("touchstart", (e) => {
      touchStart = e.touches[0];
    }, { passive: true });
    this.canvas.addEventListener("touchend", (e) => {
      if (!touchStart || this.state !== "running") return;
      const dx = e.changedTouches[0].clientX - touchStart.clientX;
      const dy = e.changedTouches[0].clientY - touchStart.clientY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      this.queueDirection(
        Math.abs(dx) > Math.abs(dy)
          ? { x: Math.sign(dx), y: 0 }
          : { x: 0, y: Math.sign(dy) }
      );
      touchStart = null;
    }, { passive: true });

    this.ui.startBtn.addEventListener("click", () => this.start());

    // Auto-pause when the tab is hidden or the game scrolls out of view.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && this.state === "running") this.togglePause();
    });
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && this.state === "running") this.togglePause();
        });
      },
      { threshold: 0.15 }
    ).observe(this.canvas);
  }

  queueDirection(dir) {
    const last = this.inputQueue[this.inputQueue.length - 1] || this.dir;
    // Reject 180° reversals and duplicates; keep the queue tiny.
    if ((dir.x === -last.x && dir.y === -last.y) || (dir.x === last.x && dir.y === last.y)) return;
    if (this.inputQueue.length < 3) this.inputQueue.push(dir);
  }

  /* ----- lifecycle ----- */

  start() {
    this.resetWorld();
    this.state = "running";
    this.ui.overlay.classList.add("hidden");
    this.setBadge("running");
    this.lastTime = performance.now();
    if (!this.rafId) this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  togglePause() {
    if (this.state === "running") {
      this.state = "paused";
      this.setBadge("paused");
      this.showOverlay("paused", "press P to resume", "▶ resume");
    } else if (this.state === "paused") {
      this.state = "running";
      this.setBadge("running");
      this.ui.overlay.classList.add("hidden");
      this.lastTime = performance.now();
      if (!this.rafId) this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  }

  gameOver() {
    this.state = "over";
    this.setBadge("crashed");
    if (this.score > this.best) {
      this.best = this.score;
      localStorage.setItem(this.cfg.storageKey, String(this.best));
      this.ui.best.textContent = this.best;
      this.showOverlay(USER_DATA.game.gameOverTitle, `new high score: ${this.score} 🏆`, "▶ run again");
    } else {
      this.showOverlay(USER_DATA.game.gameOverTitle, USER_DATA.game.gameOverSub, "▶ run again");
    }
  }

  showOverlay(title, sub, btnLabel) {
    this.ui.overlayTitle.textContent = title;
    this.ui.overlaySub.textContent = sub;
    this.ui.startBtn.textContent = btnLabel;
    this.ui.overlay.classList.remove("hidden");
  }

  setBadge(text) {
    this.ui.badge.textContent = text;
  }

  updateHUD() {
    this.ui.score.textContent = this.score;
    this.ui.speed.textContent = `${(this.cfg.baseStepMs / this.stepMs).toFixed(1)}x`;
  }

  /* ----- simulation ----- */

  step() {
    if (this.inputQueue.length) this.dir = this.inputQueue.shift();

    this.prevSnake = this.snake.map((s) => ({ ...s }));
    const head = {
      x: this.snake[0].x + this.dir.x,
      y: this.snake[0].y + this.dir.y,
    };

    // Wall or self collision → game over.
    if (
      head.x < 0 || head.x >= this.cfg.cols ||
      head.y < 0 || head.y >= this.cfg.rows ||
      this.snake.some((s, i) => i < this.snake.length - 1 && s.x === head.x && s.y === head.y)
    ) {
      this.gameOver();
      return;
    }

    this.snake.unshift(head);

    if (head.x === this.food.x && head.y === this.food.y) {
      this.score += 10;
      this.foodsEaten++;
      if (this.foodsEaten % this.cfg.speedUpEvery === 0) {
        this.stepMs = Math.max(this.cfg.minStepMs, this.stepMs * this.cfg.speedUpFactor);
      }
      this.spawnFood();
      this.updateHUD();
      // prevSnake is one shorter than snake after growth; pad the tail so
      // interpolation stays aligned.
      this.prevSnake.push({ ...this.prevSnake[this.prevSnake.length - 1] });
    } else {
      this.snake.pop();
    }
  }

  /* ----- render loop (fixed timestep + interpolation) ----- */

  loop(now) {
    this.rafId = null;
    if (this.state !== "running") {
      this.drawFrame(1);
      return;
    }

    const delta = Math.min(now - this.lastTime, 250); // clamp tab-switch spikes
    this.lastTime = now;
    this.accumulator += delta;
    this.foodPulse += delta;

    while (this.accumulator >= this.stepMs && this.state === "running") {
      this.step();
      this.accumulator -= this.stepMs;
    }

    const alpha = this.state === "running" ? this.accumulator / this.stepMs : 1;
    this.drawFrame(alpha);

    if (this.state === "running") {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  }

  drawFrame(alpha) {
    const { ctx, cfg } = this;
    const W = cfg.cols * cfg.cell;
    const H = cfg.rows * cfg.cell;

    // Board
    ctx.fillStyle = "#060910";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(148, 163, 200, 0.05)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 1; x < cfg.cols; x++) {
      ctx.moveTo(x * cfg.cell + 0.5, 0);
      ctx.lineTo(x * cfg.cell + 0.5, H);
    }
    for (let y = 1; y < cfg.rows; y++) {
      ctx.moveTo(0, y * cfg.cell + 0.5);
      ctx.lineTo(W, y * cfg.cell + 0.5);
    }
    ctx.stroke();

    // Food — pulsing "data packet" diamond
    const pulse = 0.85 + 0.15 * Math.sin(this.foodPulse / 180);
    const fx = (this.food.x + 0.5) * cfg.cell;
    const fy = (this.food.y + 0.5) * cfg.cell;
    const fr = cfg.cell * 0.3 * pulse;

    ctx.save();
    ctx.shadowColor = "rgba(255, 196, 107, 0.9)";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#ffc46b";
    ctx.translate(fx, fy);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-fr, -fr, fr * 2, fr * 2);
    ctx.restore();

    // Snake — interpolated, rounded segments, glowing head
    const n = this.snake.length;
    for (let i = n - 1; i >= 0; i--) {
      const cur = this.snake[i];
      const prev = this.prevSnake[i] || cur;
      const x = (prev.x + (cur.x - prev.x) * alpha) * cfg.cell;
      const y = (prev.y + (cur.y - prev.y) * alpha) * cfg.cell;

      const t = i / Math.max(n - 1, 1);
      const pad = 2 + t * 2.5;
      const size = cfg.cell - pad * 2;
      const radius = 7 - t * 3;

      if (i === 0) {
        ctx.save();
        ctx.shadowColor = "rgba(56, 225, 200, 0.85)";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "#38e1c8";
        roundRect(ctx, x + pad, y + pad, size, size, radius);
        ctx.fill();
        ctx.restore();

        // Eyes
        ctx.fillStyle = "#04110e";
        const ex = x + cfg.cell / 2 + this.dir.x * 5;
        const ey = y + cfg.cell / 2 + this.dir.y * 5;
        const off = 4.5;
        const perp = { x: this.dir.y, y: this.dir.x };
        ctx.beginPath();
        ctx.arc(ex + perp.x * off, ey + perp.y * off, 2.1, 0, Math.PI * 2);
        ctx.arc(ex - perp.x * off, ey - perp.y * off, 2.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const g = Math.round(225 - t * 90);
        ctx.fillStyle = `rgba(56, ${g}, 200, ${1 - t * 0.45})`;
        roundRect(ctx, x + pad, y + pad, size, size, radius);
        ctx.fill();
      }
    }

    // Paused watermark
    if (this.state === "paused") {
      ctx.fillStyle = "rgba(232, 236, 246, 0.12)";
      ctx.font = "700 52px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText("PAUSED", W / 2, H / 2);
    }
  }
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function initGame() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas || !canvas.getContext) return;

  document.getElementById("overlayTitle").textContent = USER_DATA.game.title;
  document.getElementById("overlaySub").textContent = USER_DATA.game.subtitle;

  new SnakeGame(canvas);
}

/* =========================================================================
   COMPANION BOT — "unit-07"
   =========================================================================
   A floating drone that escorts the cursor with critically-damped spring
   physics, wanders on its own when the mouse goes idle, and gets out of
   the way (dodge mode) whenever the pointer is over anything interactive.

   Performance notes:
   • One rAF loop, transform-only writes (translate3d + rotate) — no
     layout reads or writes per frame, so zero layout thrashing.
   • Viewport size is cached and refreshed only on resize.
   • The wrapper is pointer-events:none; only the 60px drone body is
     hoverable, and even that is disabled while dodging — the bot can
     never intercept a click meant for the page.
   • On touch devices / prefers-reduced-motion it parks bottom-right
     with no physics loop at all.
   ========================================================================= */

class CompanionBot {
  constructor(root) {
    this.root = root;
    this.body = document.getElementById("companionBody");
    this.bubble = document.getElementById("companionBubble");
    this.cfg = USER_DATA.companion;

    // Physics state
    this.x = window.innerWidth * 0.75;
    this.y = window.innerHeight * 0.35;
    this.vx = 0; this.vy = 0;

    // Pointer state
    this.mx = this.x; this.my = this.y;
    this.lastMouseMove = 0;   // 0 = mouse hasn't moved yet → wander
    this.dodging = false;

    // Cached viewport
    this.vw = window.innerWidth;
    this.vh = window.innerHeight;

    this.bubbleTimer = null;
    this.lastQuip = performance.now();

    this.bindEvents();
    this.say(this.cfg.greeting, 3200);
    requestAnimationFrame((t) => this.loop(t));
  }

  /* ----- events (all passive; nothing here touches layout) ----- */

  bindEvents() {
    window.addEventListener("pointermove", (e) => {
      this.mx = e.clientX;
      this.my = e.clientY;
      this.lastMouseMove = performance.now();
    }, { passive: true });

    window.addEventListener("resize", () => {
      this.vw = window.innerWidth;
      this.vh = window.innerHeight;
    }, { passive: true });

    // Politeness: if the pointer is over anything interactive, back off.
    const INTERACTIVE = "a, button, input, textarea, .project-card, .filter-pill, .game, .nav, .skill-chip";
    document.addEventListener("pointerover", (e) => {
      const hoveringBot = this.root.contains(e.target);
      this.dodging = !hoveringBot && !!(e.target.closest && e.target.closest(INTERACTIVE));
      this.root.classList.toggle("dodge", this.dodging);
    }, { passive: true });

    // Talk on hover and click.
    this.body.addEventListener("pointerenter", () => this.sayRandom());
    this.body.addEventListener("click", () => this.sayRandom());
  }

  /* ----- dialogue ----- */

  sayRandom() {
    const { lines } = this.cfg;
    if (!lines || !lines.length) return;
    let line;
    do {
      line = lines[Math.floor(Math.random() * lines.length)];
    } while (line === this.lastLine && lines.length > 1);
    this.lastLine = line;
    this.say(line);
    this.lastQuip = performance.now();
  }

  say(text, holdMs = 3600) {
    this.bubble.textContent = text;
    this.bubble.classList.add("show");
    clearTimeout(this.bubbleTimer);
    this.bubbleTimer = setTimeout(() => this.bubble.classList.remove("show"), holdMs);
  }

  /* ----- per-frame target selection ----- */

  computeTarget(now) {
    const idleFor = now - this.lastMouseMove;

    // Autonomous wander when the mouse has been idle for a while
    // (or hasn't moved at all yet). Smooth lissajous drift — no RNG jitter.
    if (this.lastMouseMove === 0 || idleFor > 3500) {
      const t = now * 0.001;
      return {
        tx: this.vw * (0.5 + 0.33 * Math.sin(t * 0.21) * Math.cos(t * 0.09)),
        ty: this.vh * (0.42 + 0.26 * Math.sin(t * 0.16 + 1.7)),
      };
    }

    // Dodge: retreat along the cursor→bot axis to a respectful distance.
    if (this.dodging) {
      let dx = this.x - this.mx;
      let dy = this.y - this.my;
      const dist = Math.hypot(dx, dy) || 1;
      const RETREAT = 300;
      return {
        tx: this.mx + (dx / dist) * RETREAT,
        ty: this.my + (dy / dist) * RETREAT,
      };
    }

    // Default: orbit lazily around a point offset from the cursor.
    const angle = now * 0.00045;
    const R = 92;
    return {
      tx: this.mx + Math.cos(angle) * R,
      ty: this.my + Math.sin(angle * 1.3) * R * 0.7 - 30,
    };
  }

  /* ----- main loop ----- */

  loop(now) {
    const { tx, ty } = this.computeTarget(now);

    // Spring physics (frame-rate independent-ish via dt scaling, clamped
    // so a background-tab return doesn't teleport the bot).
    const dt = Math.min((now - (this.prevT || now)) / 16.667, 3);
    this.prevT = now;

    const K = 0.014;       // spring stiffness
    const DAMP = 0.90;     // velocity retention (elastic settle)

    this.vx = (this.vx + (tx - this.x) * K * dt) * Math.pow(DAMP, dt);
    this.vy = (this.vy + (ty - this.y) * K * dt) * Math.pow(DAMP, dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Keep on-screen (below the fixed nav, inside the viewport).
    this.x = Math.max(40, Math.min(this.vw - 40, this.x));
    this.y = Math.max(96, Math.min(this.vh - 56, this.y));

    // Bank into turns — pure transform, GPU-composited.
    const tilt = Math.max(-16, Math.min(16, this.vx * 1.6));
    this.root.style.transform = `translate3d(${this.x - 30}px, ${this.y - 30}px, 0)`;
    this.body.style.transform = `rotate(${tilt}deg)`;

    // Flip the bubble near the right/top edges so it stays visible.
    this.root.classList.toggle("flip-x", this.x > this.vw - 280);
    this.root.classList.toggle("flip-y", this.y < 190);

    // Occasional unprompted quip (only when tab is visible & not dodging).
    const interval = this.cfg.quipIntervalMs;
    if (interval > 0 && !document.hidden && !this.dodging && now - this.lastQuip > interval) {
      this.sayRandom();
    }

    requestAnimationFrame((t) => this.loop(t));
  }
}

function initCompanion() {
  const root = document.getElementById("companion");
  if (!root || !USER_DATA.companion) return;

  const bubbleEl = document.getElementById("companionBubble");
  bubbleEl.dataset.name = USER_DATA.companion.name || "unit-07";
  document.getElementById("companionBody").title = USER_DATA.companion.name || "unit-07";

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Touch devices & reduced-motion users get a calm, parked bot:
  // bottom-right, idle bob only (CSS), tap to make it talk.
  if (coarse || reduced) {
    root.classList.add("companion--parked", "flip-x");
    const bubble = document.getElementById("companionBubble");
    const body = document.getElementById("companionBody");
    let timer = null;
    body.addEventListener("click", () => {
      const lines = USER_DATA.companion.lines;
      bubble.textContent = lines[Math.floor(Math.random() * lines.length)];
      bubble.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => bubble.classList.remove("show"), 3600);
    });
    return;
  }

  new CompanionBot(root);
}
