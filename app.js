(() => {
  "use strict";

  const STORAGE_KEY = "gh-profile-studio-v1";

  const TECH_CATALOG = [
    // Languages
    { id: "python", label: "Python", logo: "python", color: "3776AB", logoColor: "white" },
    { id: "javascript", label: "JavaScript", logo: "javascript", color: "F7DF1E", logoColor: "black" },
    { id: "typescript", label: "TypeScript", logo: "typescript", color: "3178C6", logoColor: "white" },
    { id: "java", label: "Java", logo: "openjdk", color: "ED8B00", logoColor: "white" },
    { id: "c", label: "C", logo: "c", color: "A8B9CC", logoColor: "black" },
    { id: "cpp", label: "C++", logo: "cplusplus", color: "00599C", logoColor: "white" },
    { id: "go", label: "Go", logo: "go", color: "00ADD8", logoColor: "white" },
    { id: "rust", label: "Rust", logo: "rust", color: "000000", logoColor: "white" },
    { id: "sql", label: "SQL", logo: "postgresql", color: "4169E1", logoColor: "white" },
    // Frontend
    { id: "html5", label: "HTML5", logo: "html5", color: "E34F26", logoColor: "white" },
    { id: "css3", label: "CSS3", logo: "css3", color: "1572B6", logoColor: "white" },
    { id: "react", label: "React", logo: "react", color: "20232A", logoColor: "61DAFB" },
    { id: "nextjs", label: "Next.js", logo: "nextdotjs", color: "000000", logoColor: "white" },
    { id: "vue", label: "Vue.js", logo: "vuedotjs", color: "4FC08D", logoColor: "white" },
    { id: "tailwind", label: "Tailwind CSS", logo: "tailwindcss", color: "06B6D4", logoColor: "white" },
    { id: "vite", label: "Vite", logo: "vite", color: "646CFF", logoColor: "white" },
    // Backend & APIs
    { id: "nodejs", label: "Node.js", logo: "nodedotjs", color: "339933", logoColor: "white" },
    { id: "express", label: "Express", logo: "express", color: "000000", logoColor: "white" },
    { id: "django", label: "Django", logo: "django", color: "092E20", logoColor: "white" },
    { id: "flask", label: "Flask", logo: "flask", color: "000000", logoColor: "white" },
    { id: "fastapi", label: "FastAPI", logo: "fastapi", color: "009688", logoColor: "white" },
    { id: "spring", label: "Spring Boot", logo: "springboot", color: "6DB33F", logoColor: "white" },
    // Databases
    { id: "mongodb", label: "MongoDB", logo: "mongodb", color: "47A248", logoColor: "white" },
    { id: "mysql", label: "MySQL", logo: "mysql", color: "4479A1", logoColor: "white" },
    { id: "postgres", label: "PostgreSQL", logo: "postgresql", color: "316192", logoColor: "white" },
    { id: "redis", label: "Redis", logo: "redis", color: "DC382D", logoColor: "white" },
    { id: "firebase", label: "Firebase", logo: "firebase", color: "FFCA28", logoColor: "black" },
    // Cloud, DevOps & Tools
    { id: "git", label: "Git", logo: "git", color: "F05032", logoColor: "white" },
    { id: "github", label: "GitHub", logo: "github", color: "181717", logoColor: "white" },
    { id: "docker", label: "Docker", logo: "docker", color: "2496ED", logoColor: "white" },
    { id: "linux", label: "Linux", logo: "linux", color: "FCC624", logoColor: "black" },
    { id: "vscode", label: "VS Code", logo: "visualstudiocode", color: "007ACC", logoColor: "white" },
    { id: "postman", label: "Postman", logo: "postman", color: "FF6C37", logoColor: "white" },
    { id: "aws", label: "AWS", logo: "amazonaws", color: "232F3E", logoColor: "white" },
    { id: "vercel", label: "Vercel", logo: "vercel", color: "000000", logoColor: "white" },
    { id: "figma", label: "Figma", logo: "figma", color: "F24E1E", logoColor: "white" }
  ];

  const SOCIAL_FIELDS = [
    { key: "linkedin", label: "LinkedIn", placeholder: "username", color: "0A66C2", logo: "linkedin", prefix: "https://linkedin.com/in/" },
    { key: "x", label: "X / Twitter", placeholder: "handle", color: "000000", logo: "x", prefix: "https://x.com/" },
    { key: "email", label: "Email", placeholder: "you@example.com", color: "D14836", logo: "gmail", prefix: "mailto:" },
    { key: "leetcode", label: "LeetCode", placeholder: "username", color: "FFA116", logo: "leetcode", prefix: "https://leetcode.com/u/" },
    { key: "youtube", label: "YouTube", placeholder: "@channel", color: "FF0000", logo: "youtube", prefix: "https://youtube.com/" },
    { key: "devto", label: "Dev.to", placeholder: "username", color: "0A0A0A", logo: "devdotto", prefix: "https://dev.to/" },
    { key: "hashnode", label: "Hashnode", placeholder: "@username", color: "2962FF", logo: "hashnode", prefix: "https://hashnode.com/" },
    { key: "instagram", label: "Instagram", placeholder: "username", color: "E4405F", logo: "instagram", prefix: "https://instagram.com/" }
  ];

  const PRESETS = {
    student: {
      name: "Nikhil Sk",
      username: "dkayush7373",
      tagline: "Information Science Student | Aspiring Software Engineer",
      bio: "Passionate about building clean, practical software and learning in public.",
      location: "India",
      website: "",
      workingOn: "Open-source developer tools & full-stack projects",
      learning: "System Design, TypeScript, and Cloud Fundamentals",
      askMe: "Python, JavaScript, Git/GitHub, and DSA",
      funFact: "I solve bugs faster right after a short walk.",
      badgeStyle: "for-the-badge",
      statsTheme: "tokyonight",
      showViews: true,
      showStats: true,
      showTopLangs: true,
      showStreak: true,
      hideBorder: true,
      alignCenter: true,
      selectedTech: ["python", "javascript", "java", "html5", "css3", "react", "nodejs", "mongodb", "git", "github", "vscode"],
      customTech: [],
      socials: {
        linkedin: "",
        x: "",
        email: "dkayush73@gmail.com",
        leetcode: "",
        youtube: "",
        devto: "",
        hashnode: "",
        instagram: ""
      }
    },
    fullstack: {
      name: "Alex Rivera",
      username: "octocat",
      tagline: "Full-Stack Developer | TypeScript, React & Node.js",
      bio: "Shipping fast, accessible web apps and developer APIs.",
      location: "San Francisco",
      website: "https://github.com/octocat",
      workingOn: "A lightweight real-time collaboration platform",
      learning: "Rust, WebAssembly, and distributed caching",
      askMe: "React performance, REST/GraphQL APIs, PostgreSQL, Docker",
      funFact: "I prefer writing one good script over repeating a task twice.",
      badgeStyle: "flat-square",
      statsTheme: "dracula",
      showViews: true,
      showStats: true,
      showTopLangs: true,
      showStreak: false,
      hideBorder: false,
      alignCenter: false,
      selectedTech: ["typescript", "javascript", "react", "nextjs", "tailwind", "nodejs", "express", "postgres", "redis", "docker", "linux", "aws"],
      customTech: [],
      socials: {
        linkedin: "alexrivera",
        x: "alexrivera_dev",
        email: "alex@example.com",
        leetcode: "",
        youtube: "",
        devto: "alexrivera",
        hashnode: "",
        instagram: ""
      }
    },
    minimal: {
      name: "Sam Chen",
      username: "octocat",
      tagline: "Software Engineer",
      bio: "Focused on simple, reliable systems.",
      location: "",
      website: "",
      workingOn: "",
      learning: "",
      askMe: "",
      funFact: "",
      badgeStyle: "flat",
      statsTheme: "github_dark",
      showViews: false,
      showStats: true,
      showTopLangs: true,
      showStreak: false,
      hideBorder: true,
      alignCenter: false,
      selectedTech: ["go", "python", "linux", "docker", "postgres", "git"],
      customTech: [],
      socials: {
        linkedin: "",
        x: "",
        email: "",
        leetcode: "",
        youtube: "",
        devto: "",
        hashnode: "",
        instagram: ""
      }
    }
  };

  const TEXT_FIELDS = ["name", "username", "tagline", "bio", "location", "website", "workingOn", "learning", "askMe", "funFact", "badgeStyle", "statsTheme"];
  const BOOL_FIELDS = ["showViews", "showStats", "showTopLangs", "showStreak", "hideBorder", "alignCenter"];

  let state = loadState();
  let toastTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.assign(clone(PRESETS.student), parsed, {
          socials: Object.assign(clone(PRESETS.student.socials), parsed.socials || {}),
          selectedTech: Array.isArray(parsed.selectedTech) ? parsed.selectedTech : clone(PRESETS.student.selectedTech),
          customTech: Array.isArray(parsed.customTech) ? parsed.customTech : []
        });
      }
    } catch {
      // Ignore storage errors and fall back to default preset.
    }
    return clone(PRESETS.student);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / privacy mode errors.
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function encodeShieldsPart(str) {
    return encodeURIComponent(String(str).trim().replace(/-/g, "--").replace(/_/g, "__"));
  }

  function getAllTech() {
    return [...TECH_CATALOG, ...state.customTech];
  }

  function buildTechBadgeUrl(item) {
    const label = encodeShieldsPart(item.label);
    const color = encodeURIComponent(String(item.color || "2563eb").replace(/^#/, ""));
    const params = new URLSearchParams({ style: state.badgeStyle });
    if (item.logo) params.set("logo", item.logo);
    if (item.logoColor) params.set("logoColor", item.logoColor);
    else params.set("logoColor", "white");
    return `https://img.shields.io/badge/${label}-${color}?${params.toString()}`;
  }

  function buildSocialBadge(field, rawValue) {
    const value = rawValue.trim();
    if (!value) return null;
    const isFullUrl = /^https?:\/\//i.test(value) || value.startsWith("mailto:");
    const href = isFullUrl ? value : `${field.prefix}${value}`;
    const label = encodeShieldsPart(field.label);
    const params = new URLSearchParams({
      style: state.badgeStyle,
      logo: field.logo,
      logoColor: "white"
    });
    const imgUrl = `https://img.shields.io/badge/${label}-${field.color}?${params.toString()}`;
    return { label: field.label, href, imgUrl };
  }

  function buildStatsUrls() {
    const user = (state.username || "").trim();
    if (!user) return {};
    const theme = encodeURIComponent(state.statsTheme);
    const hideBorder = state.hideBorder ? "true" : "false";
    return {
      views: `https://komarev.com/ghpvc/?username=${encodeURIComponent(user)}&style=flat-square&color=3b82f6`,
      stats: `https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(user)}&show_icons=true&theme=${theme}&hide_border=${hideBorder}`,
      topLangs: `https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(user)}&layout=compact&theme=${theme}&hide_border=${hideBorder}`,
      streak: `https://streak-stats.demolab.com/?user=${encodeURIComponent(user)}&theme=${theme}&hide_border=${hideBorder}`
    };
  }

  function generateMarkdown() {
    const lines = [];
    const center = state.alignCenter;
    const name = state.name.trim() || "Developer";
    const tagline = state.tagline.trim();
    const bio = state.bio.trim();
    const location = state.location.trim();
    const website = state.website.trim();
    const stats = buildStatsUrls();

    if (center) {
      lines.push(`<h1 align="center">Hi there, I'm ${name} 👋</h1>`);
      if (tagline) lines.push(`<h3 align="center">${tagline}</h3>`);
      lines.push("");
      if (state.showViews && stats.views) {
        lines.push(`<p align="center"><img src="${stats.views}" alt="Profile views" /></p>`);
        lines.push("");
      }
    } else {
      lines.push(`# Hi there, I'm ${name} 👋`);
      if (tagline) lines.push(`### ${tagline}`);
      lines.push("");
      if (state.showViews && stats.views) {
        lines.push(`![Profile views](${stats.views})`);
        lines.push("");
      }
    }

    if (bio) {
      lines.push(center ? `<p align="center">${bio}</p>` : bio);
      lines.push("");
    }

    const metaBits = [];
    if (location) metaBits.push(`📍 ${location}`);
    if (website) metaBits.push(`🌐 [Portfolio](${website})`);
    if (metaBits.length) {
      lines.push(center ? `<p align="center">${metaBits.join(" • ")}</p>` : metaBits.join(" • "));
      lines.push("");
    }

    const highlights = [];
    if (state.workingOn.trim()) highlights.push(`- 🔭 Currently working on **${state.workingOn.trim()}**`);
    if (state.learning.trim()) highlights.push(`- 🌱 Currently learning **${state.learning.trim()}**`);
    if (state.askMe.trim()) highlights.push(`- 💬 Ask me about **${state.askMe.trim()}**`);
    if (state.funFact.trim()) highlights.push(`- ⚡ Fun fact: **${state.funFact.trim()}**`);

    if (highlights.length) {
      lines.push("## About Me");
      lines.push("");
      lines.push(...highlights);
      lines.push("");
    }

    const allTech = getAllTech();
    const chosenTech = allTech.filter((t) => state.selectedTech.includes(t.id));
    if (chosenTech.length) {
      lines.push("## Tech Stack");
      lines.push("");
      const imgs = chosenTech.map((t) => `<img src="${buildTechBadgeUrl(t)}" alt="${t.label}" />`);
      if (center) {
        lines.push('<p align="center">');
        imgs.forEach((tag) => lines.push(`  ${tag}`));
        lines.push("</p>");
      } else {
        lines.push(...chosenTech.map((t) => `![${t.label}](${buildTechBadgeUrl(t)})`));
      }
      lines.push("");
    }

    const socialBadges = SOCIAL_FIELDS
      .map((field) => buildSocialBadge(field, state.socials[field.key] || ""))
      .filter(Boolean);

    if (socialBadges.length) {
      lines.push("## Connect with Me");
      lines.push("");
      if (center) {
        lines.push('<p align="center">');
        socialBadges.forEach((b) => lines.push(`  <a href="${b.href}" target="_blank" rel="noopener noreferrer"><img src="${b.imgUrl}" alt="${b.label}" /></a>`));
        lines.push("</p>");
      } else {
        lines.push(...socialBadges.map((b) => `[![${b.label}](${b.imgUrl})](${b.href})`));
      }
      lines.push("");
    }

    const hasStatsSection = (state.showStats || state.showTopLangs || state.showStreak) && stats.stats;
    if (hasStatsSection) {
      lines.push("## GitHub Stats");
      lines.push("");
      if (center) lines.push('<p align="center">');
      if (state.showStats) {
        lines.push(center
          ? `  <img src="${stats.stats}" alt="${state.username}'s GitHub Stats" height="165" />`
          : `![${state.username}'s GitHub Stats](${stats.stats})`);
      }
      if (state.showTopLangs) {
        lines.push(center
          ? `  <img src="${stats.topLangs}" alt="Top Languages" height="165" />`
          : `![Top Languages](${stats.topLangs})`);
      }
      if (center) {
        lines.push("</p>");
        lines.push("");
      }
      if (state.showStreak) {
        lines.push(center
          ? `<p align="center"><img src="${stats.streak}" alt="GitHub Streak" /></p>`
          : `![GitHub Streak](${stats.streak})`);
      }
      lines.push("");
    }

    lines.push("---");
    lines.push("*Built with [GitHub Profile Studio](https://dkayush7373.github.io/github-profile-studio/)*");

    return lines.join("\n").trim() + "\n";
  }

  function renderPreview() {
    const container = document.getElementById("previewContent");
    container.className = `markdown-body${state.alignCenter ? " centered" : ""}`;

    const user = (state.username || "username").trim();
    document.getElementById("previewFileLabel").textContent = `${user}/${user}/README.md`;

    const parts = [];
    const name = escapeHtml(state.name.trim() || "Developer");
    parts.push(`<h1>Hi there, I'm ${name} 👋</h1>`);

    if (state.tagline.trim()) {
      parts.push(`<h3>${escapeHtml(state.tagline.trim())}</h3>`);
    }

    const stats = buildStatsUrls();
    if (state.showViews && stats.views) {
      parts.push(`<p><img src="${escapeHtml(stats.views)}" alt="Profile views" /></p>`);
    }

    if (state.bio.trim()) {
      parts.push(`<p>${escapeHtml(state.bio.trim())}</p>`);
    }

    const metaBits = [];
    if (state.location.trim()) metaBits.push(`📍 ${escapeHtml(state.location.trim())}`);
    if (state.website.trim()) {
      const safeUrl = /^https?:\/\//i.test(state.website.trim()) ? state.website.trim() : "";
      if (safeUrl) metaBits.push(`🌐 <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">Portfolio</a>`);
    }
    if (metaBits.length) parts.push(`<p>${metaBits.join(" &bull; ")}</p>`);

    const highlights = [];
    if (state.workingOn.trim()) highlights.push(`<li>🔭 Currently working on <strong>${escapeHtml(state.workingOn.trim())}</strong></li>`);
    if (state.learning.trim()) highlights.push(`<li>🌱 Currently learning <strong>${escapeHtml(state.learning.trim())}</strong></li>`);
    if (state.askMe.trim()) highlights.push(`<li>💬 Ask me about <strong>${escapeHtml(state.askMe.trim())}</strong></li>`);
    if (state.funFact.trim()) highlights.push(`<li>⚡ Fun fact: <strong>${escapeHtml(state.funFact.trim())}</strong></li>`);
    if (highlights.length) {
      parts.push(`<h2>About Me</h2><ul>${highlights.join("")}</ul>`);
    }

    const chosenTech = getAllTech().filter((t) => state.selectedTech.includes(t.id));
    if (chosenTech.length) {
      const imgs = chosenTech
        .map((t) => `<img src="${escapeHtml(buildTechBadgeUrl(t))}" alt="${escapeHtml(t.label)}" loading="lazy" />`)
        .join("");
      parts.push(`<h2>Tech Stack</h2><div class="badge-row">${imgs}</div>`);
    }

    const socialBadges = SOCIAL_FIELDS
      .map((field) => buildSocialBadge(field, state.socials[field.key] || ""))
      .filter(Boolean);
    if (socialBadges.length) {
      const links = socialBadges
        .map((b) => `<a href="${escapeHtml(b.href)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(b.imgUrl)}" alt="${escapeHtml(b.label)}" loading="lazy" /></a>`)
        .join("");
      parts.push(`<h2>Connect with Me</h2><div class="badge-row">${links}</div>`);
    }

    if ((state.showStats || state.showTopLangs || state.showStreak) && stats.stats) {
      const cards = [];
      if (state.showStats) cards.push(`<img src="${escapeHtml(stats.stats)}" alt="GitHub Stats" loading="lazy" />`);
      if (state.showTopLangs) cards.push(`<img src="${escapeHtml(stats.topLangs)}" alt="Top Languages" loading="lazy" />`);
      if (state.showStreak) cards.push(`<img src="${escapeHtml(stats.streak)}" alt="GitHub Streak" loading="lazy" />`);
      parts.push(`<h2>GitHub Stats</h2><div class="stats-row">${cards.join("")}</div>`);
    }

    container.innerHTML = parts.join("");
  }

  function renderTechPicker() {
    const picker = document.getElementById("techPicker");
    const q = document.getElementById("techSearch").value.trim().toLowerCase();
    const list = getAllTech().filter((t) => !q || t.label.toLowerCase().includes(q));

    picker.innerHTML = list.map((item) => {
      const selected = state.selectedTech.includes(item.id);
      const hex = `#${String(item.color || "3b82f6").replace(/^#/, "")}`;
      return `<button type="button" class="tech-chip${selected ? " selected" : ""}" data-tech="${escapeHtml(item.id)}" aria-pressed="${selected}">
        <span class="tech-dot" style="background:${escapeHtml(hex)}"></span>
        <span>${escapeHtml(item.label)}</span>
      </button>`;
    }).join("");

    document.getElementById("selectedCount").textContent = `${state.selectedTech.length} selected`;
  }

  function renderSocialInputs() {
    const root = document.getElementById("socialInputs");
    root.innerHTML = SOCIAL_FIELDS.map((field) => `
      <label class="field">
        <span>${escapeHtml(field.label)}</span>
        <input type="text" data-social="${escapeHtml(field.key)}" placeholder="${escapeHtml(field.placeholder)}" value="${escapeHtml(state.socials[field.key] || "")}" />
      </label>
    `).join("");

    root.querySelectorAll("input[data-social]").forEach((input) => {
      input.addEventListener("input", () => {
        state.socials[input.dataset.social] = input.value;
        updateOutputs();
      });
    });
  }

  function syncFormFromState() {
    TEXT_FIELDS.forEach((key) => {
      const el = document.getElementById(key);
      if (el) el.value = state[key] || "";
    });
    BOOL_FIELDS.forEach((key) => {
      const el = document.getElementById(key);
      if (el) el.checked = Boolean(state[key]);
    });
    renderSocialInputs();
    renderTechPicker();
  }

  function updateOutputs() {
    const md = generateMarkdown();
    document.getElementById("markdownOutput").value = md;
    document.getElementById("charCount").textContent = `${md.length.toLocaleString()} chars`;
    document.getElementById("selectedCount").textContent = `${state.selectedTech.length} selected`;
    renderPreview();
    saveState();
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function copyMarkdown() {
    const md = generateMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      showToast("Copied README Markdown to clipboard!");
    } catch {
      const area = document.getElementById("markdownOutput");
      switchTab("markdown");
      area.select();
      document.execCommand("copy");
      showToast("Copied README Markdown!");
    }
  }

  function downloadMarkdown() {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded README.md!");
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `tab-${tabName}`);
    });
  }

  function bindEvents() {
    TEXT_FIELDS.forEach((key) => {
      const el = document.getElementById(key);
      if (!el) return;
      el.addEventListener("input", () => {
        state[key] = el.value;
        updateOutputs();
      });
      el.addEventListener("change", () => {
        state[key] = el.value;
        updateOutputs();
      });
    });

    BOOL_FIELDS.forEach((key) => {
      const el = document.getElementById(key);
      if (!el) return;
      el.addEventListener("change", () => {
        state[key] = el.checked;
        updateOutputs();
      });
    });

    document.getElementById("techSearch").addEventListener("input", renderTechPicker);

    document.getElementById("techPicker").addEventListener("click", (e) => {
      const btn = e.target.closest(".tech-chip");
      if (!btn) return;
      const id = btn.dataset.tech;
      if (state.selectedTech.includes(id)) {
        state.selectedTech = state.selectedTech.filter((x) => x !== id);
      } else {
        state.selectedTech.push(id);
      }
      renderTechPicker();
      updateOutputs();
    });

    document.getElementById("btn-add-custom").addEventListener("click", () => {
      const labelEl = document.getElementById("customLabel");
      const logoEl = document.getElementById("customLogo");
      const colorEl = document.getElementById("customColor");
      const label = labelEl.value.trim();
      if (!label) {
        showToast("Enter a badge label first.");
        labelEl.focus();
        return;
      }
      const id = `custom-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;
      state.customTech.push({
        id,
        label,
        logo: logoEl.value.trim().toLowerCase(),
        color: colorEl.value.replace(/^#/, ""),
        logoColor: "white"
      });
      state.selectedTech.push(id);
      labelEl.value = "";
      logoEl.value = "";
      renderTechPicker();
      updateOutputs();
      showToast(`Added "${label}" badge!`);
    });

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        state = clone(preset);
        syncFormFromState();
        updateOutputs();
        showToast(`Loaded "${btn.textContent.trim()}" preset`);
      });
    });

    document.getElementById("btn-reset").addEventListener("click", () => {
      state = clone(PRESETS.student);
      syncFormFromState();
      updateOutputs();
      showToast("Reset to default template");
    });

    document.getElementById("btn-copy").addEventListener("click", copyMarkdown);
    document.getElementById("btn-download").addEventListener("click", downloadMarkdown);

    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        copyMarkdown();
      }
    });
  }

  syncFormFromState();
  bindEvents();
  updateOutputs();
})();
