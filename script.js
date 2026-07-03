/* =========================================================================
   USER_DATA — THE ONLY PLACE YOU SHOULD NEED TO EDIT
   =========================================================================
   Everything rendered on the page (terminal intro, stats banner, about,
   education, experience timeline, project grid, skills matrix) is built
   from this single object. Nothing below "RENDER LOGIC" hardcodes content.

   HOW TO ADD THINGS LATER
   -------------------------------------------------------------------------
   • New job / project experience  -> push a new object into
     USER_DATA.experience (see the array below for the exact shape).
   • New project card              -> push a new object into
     USER_DATA.projects. Set `tags` to control which filter pills it
     shows up under (tags are generated automatically from whatever
     strings you use — no need to register them anywhere else).
   • New stat (e.g. a hackathon win)-> push { value, label, sub } into
     USER_DATA.stats.
   • New skill category / skill    -> push into USER_DATA.skills, or add
     a string to an existing category's `items` array.
   • New education entry           -> push into USER_DATA.education.

   That's it — the DOM re-renders from whatever is in this object, so a
   future update is just editing data, never markup.
   ========================================================================= */

const USER_DATA = {
  profile: {
    name: "Aditya Lokesh",
    firstName: "Aditya",
    role: "Software & AI Engineer",
    tagline: "Full-stack builder. LLM/agentic systems. Low-level systems programmer.",
    location: "Sydney, Australia",
    status: "Penultimate-year Computer Engineering student — open to internships & new grad roles",
    summary:
      "Penultimate-year Computer Engineering student combining top-tier algorithmic proficiency " +
      "(LeetCode 1908, Top 4%) with applied experience in full-stack engineering and Large " +
      "Language Models (LLMs). Proven ability to scope, build, and ship agentic workflows and " +
      "production-ready applications — from stateful LangGraph incident-resolution engines to " +
      "zero-dependency C++ systems. Passionate about owning the entire software development " +
      "lifecycle to build scalable systems that solve real-world customer problems.",
    email: "adityalokeshaus@gmail.com",
    phone: "+61 410 901 807",
    links: {
      github: "https://github.com/rapidsymphony",
      linkedin: "https://www.linkedin.com/in/aditya-lokesh-au",
      leetcode: "https://leetcode.com/u/Flash0732",
    },
  },

  // Shown as animated `$ command` / output pairs inside the terminal header.
  // Add or remove lines freely — the typing effect just iterates the array.
  terminalLines: [
    { cmd: "whoami", output: "Aditya Lokesh — Software & AI Engineer" },
    { cmd: "cat status.txt", output: "Computer Engineering @ UNSW Sydney · AI/Systems concentration" },
    { cmd: "leetcode --rating", output: "1908 rated · Top 4% worldwide" },
    { cmd: "./run.sh --deploy", output: "Building scalable, production-grade systems..." },
  ],

  // Headline metrics — the numbers a recruiter should see in 3 seconds.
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
      details: "Concentrations: Artificial Intelligence & Computer Systems. Current coursework: Agile SDLC, CI/CD & RESTful API Design, Low-Level Computing.",
    },
    {
      school: "IIIT Chennai",
      degree: "B.Tech. & M.Tech. in Computer Science",
      location: "Chennai, India",
      period: "Jul 2023 – Sep 2025",
      highlight: "GPA: 9.15/10.00",
      details: "Awarded Certificate of Merit for 2nd Highest CGPA. Concentrations: Computer Systems, Intelligence & Modeling/Simulations.",
    },
  ],

  // Experience timeline — internships, team projects, anything resume-worthy.
  // `tags` double as the source for the project-filter pills where relevant.
  experience: [
    {
      role: "AI Engineering Intern",
      org: "Venture Vertex",
      location: "Texas, USA (Remote)",
      period: "Dec 2025 – Feb 2026",
      bullets: [
        "Owned the end-to-end architecture of an Automated Incident Resolution Engine, leveraging LangGraph to design stateful control flows for complex decision logic.",
        "Architected the engine's core state machine, decomposing incident triage into composable, debuggable decision nodes.",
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
        "Engineered the TypeScript backend for a state-driven university student simulation, designing RESTful API endpoints to decouple game logic (academic progress, stamina) from the client frontend.",
        "Spearheaded test-driven development, authoring comprehensive unit and integration tests with Jest to ensure strict reliability of API routing and simulation mechanics.",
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

  // Project grid — feel free to add screenshots/links via the optional
  // `link` field (renders as a card action once you set it).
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
};

/* =========================================================================
   RENDER LOGIC — reads USER_DATA above and builds the DOM.
   You shouldn't need to touch anything below this line to update content.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderTerminal();
  renderSocial();
  renderStats();
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderFooterAndContact();
});

// --- Nav ------------------------------------------------------------------
function renderNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

// --- Terminal typing effect -------------------------------------------
function renderTerminal() {
  const body = document.getElementById("terminalBody");
  const lines = USER_DATA.terminalLines;
  body.innerHTML = "";

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) return;
    const { cmd, output } = lines[lineIndex];

    const row = document.createElement("div");
    row.className = "terminal__line";
    const prompt = document.createElement("span");
    prompt.className = "terminal__prompt";
    prompt.textContent = "$";
    const cmdSpan = document.createElement("span");
    cmdSpan.className = "terminal__cmd";
    const cursor = document.createElement("span");
    cursor.className = "terminal__cursor";

    row.appendChild(prompt);
    row.appendChild(cmdSpan);
    row.appendChild(cursor);
    body.appendChild(row);

    let charIndex = 0;
    const typeInterval = setInterval(() => {
      cmdSpan.textContent = cmd.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex >= cmd.length) {
        clearInterval(typeInterval);
        cursor.remove();

        const out = document.createElement("div");
        out.className = "terminal__output";
        out.textContent = output;
        out.style.opacity = "0";
        body.appendChild(out);
        requestAnimationFrame(() => {
          out.style.transition = "opacity 0.4s";
          out.style.opacity = "1";
        });

        lineIndex++;
        setTimeout(typeLine, 450);
      }
    }, 28);
  }

  typeLine();
}

// --- Hero social links -----------------------------------------------
function renderSocial() {
  const el = document.getElementById("heroSocial");
  const { links, email } = USER_DATA.profile;
  const items = [
    { label: "GitHub ↗", href: links.github },
    { label: "LinkedIn ↗", href: links.linkedin },
    { label: "LeetCode ↗", href: links.leetcode },
    { label: "Email ↗", href: `mailto:${email}` },
  ];
  el.innerHTML = "";
  items.forEach(({ label, href }) => {
    const a = document.createElement("a");
    a.href = href;
    a.target = href.startsWith("http") ? "_blank" : "_self";
    a.rel = "noopener noreferrer";
    a.textContent = label;
    el.appendChild(a);
  });
}

// --- Stats banner -------------------------------------------------------
function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = "";
  USER_DATA.stats.forEach(({ value, label, sub }) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = `
      <div class="stat-card__value">${value}</div>
      <div class="stat-card__label">${label}</div>
      <div class="stat-card__sub">${sub}</div>
    `;
    grid.appendChild(card);
  });
}

// --- About + education ---------------------------------------------------
function renderAbout() {
  document.getElementById("aboutText").textContent = USER_DATA.profile.summary;

  const list = document.getElementById("educationList");
  list.innerHTML = "";
  USER_DATA.education.forEach((edu) => {
    const card = document.createElement("div");
    card.className = "edu-card";
    card.innerHTML = `
      <div class="edu-card__school">${edu.school}</div>
      <div class="edu-card__degree">${edu.degree}</div>
      <div class="edu-card__meta">
        <span>${edu.location}</span>
        <span>${edu.period}</span>
      </div>
      <div class="edu-card__meta" style="margin-top:0.35rem;">
        <span class="edu-card__highlight">${edu.highlight}</span>
      </div>
    `;
    list.appendChild(card);
  });
}

// --- Experience timeline --------------------------------------------------
function renderExperience() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";
  USER_DATA.experience.forEach((job) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    const bullets = job.bullets.map((b) => `<li>${b}</li>`).join("");
    const tags = job.tags.map((t) => `<span class="tag">${t}</span>`).join("");

    item.innerHTML = `
      <div class="timeline-item__header">
        <span class="timeline-item__role">${job.role}</span>
        <span>@</span>
        <span class="timeline-item__org">${job.org}</span>
      </div>
      <div class="timeline-item__meta">${job.location} · ${job.period}</div>
      <ul class="timeline-item__bullets">${bullets}</ul>
      <div class="timeline-item__tags">${tags}</div>
    `;
    timeline.appendChild(item);
  });
}

// --- Projects grid + filters ----------------------------------------------
function renderProjects() {
  const filtersEl = document.getElementById("filters");
  const gridEl = document.getElementById("projectGrid");

  const allTags = ["All", ...new Set(USER_DATA.projects.flatMap((p) => p.tags))];

  filtersEl.innerHTML = "";
  allTags.forEach((tag, i) => {
    const pill = document.createElement("button");
    pill.className = "filter-pill" + (i === 0 ? " active" : "");
    pill.textContent = tag;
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

    projects.forEach((p) => {
      const card = document.createElement("div");
      card.className = "project-card";
      const desc = p.description.map((d) => `<li>${d}</li>`).join("");
      const tags = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
      card.innerHTML = `
        <div class="project-card__top">
          <div>
            <div class="project-card__title">${p.title}</div>
            <div class="project-card__meta">${p.meta}</div>
          </div>
          <div class="project-card__icon">${p.icon}</div>
        </div>
        <ul class="project-card__desc">${desc}</ul>
        <div class="project-card__tags">${tags}</div>
      `;
      gridEl.appendChild(card);
    });
  }

  paintProjects("All");
}

// --- Skills matrix ----------------------------------------------------------
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";
  USER_DATA.skills.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    const chips = cat.items.map((s) => `<span class="skill-chip">${s}</span>`).join("");
    card.innerHTML = `
      <div class="skill-card__title">${cat.category}</div>
      <div class="skill-card__list">${chips}</div>
    `;
    grid.appendChild(card);
  });
}

// --- Footer + contact ----------------------------------------------------
function renderFooterAndContact() {
  const { email, name } = USER_DATA.profile;
  const emailLink = document.getElementById("contactEmail");
  emailLink.href = `mailto:${email}`;
  emailLink.textContent = `Email ${name.split(" ")[0]} →`;

  document.getElementById("footerText").textContent =
    `© ${new Date().getFullYear()} ${name}. All rights reserved.`;
}
