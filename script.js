/* ===========================================================
   Pravesh Jain — portfolio logic (monochrome / Piyush style)
   All GitHub data fetched live in the visitor's browser.
   =========================================================== */
(function () {
  "use strict";
  const C = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

  const IC = {
    github:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.79 2.74 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18v3.24c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3L17.61 20.65Z"/></svg>',
    medium:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.39-2.88-3.39-6.42 1.52-6.42 3.39-6.42S20.96 8.46 20.96 12ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z"/></svg>',
    peerlist:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="6"/><path d="M8 7h5a4 4 0 0 1 0 8h-2v3H8V7Zm3 5h2a1 1 0 0 0 0-2h-2v2Z" fill="var(--bg)"/></svg>',
    leetcode:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.48 3.5a1.37 1.37 0 0 1 1.94 1.94l-2.3 2.3 4.9 4.9a1.37 1.37 0 1 1-1.94 1.94l-4.9-4.9a2.74 2.74 0 0 1 0-3.88l2.3-2.3ZM8.6 8.4 5.03 11.97a4.11 4.11 0 0 0 0 5.81l3.06 3.06a4.11 4.11 0 0 0 5.81 0l.9-.9a1.37 1.37 0 1 0-1.94-1.94l-.9.9a1.37 1.37 0 0 1-1.94 0L6.97 15.84a1.37 1.37 0 0 1 0-1.93L10.54 10.34A1.37 1.37 0 1 0 8.6 8.4Z"/><path d="M12.33 13.15h7.3a1.37 1.37 0 1 1 0 2.74h-7.3a1.37 1.37 0 1 1 0-2.74Z"/></svg>',
    codeforces:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="10" width="4.5" height="10" rx="1.5"/><rect x="9.75" y="4" width="4.5" height="16" rx="1.5"/><rect x="16.5" y="12.5" width="4.5" height="7.5" rx="1.5"/></svg>',
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    coffee:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 9h2a2 2 0 0 1 0 4h-2"/><path d="M6 2v2M10 2v2M14 2v2"/></svg>',
    link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z"/></svg>',
    fork:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9M12 15v3"/></svg>',
    ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/></svg>'
  };
  const LANG = {JavaScript:"#f1e05a",TypeScript:"#3178c6",Python:"#3572A5",Java:"#b07219",HTML:"#e34c26",CSS:"#563d7c",C:"#555",["C++"]:"#f34b7d",["C#"]:"#178600",Go:"#00ADD8",Rust:"#dea584",PHP:"#4F5D95",Ruby:"#701516",Shell:"#89e051",Kotlin:"#A97BFF",Swift:"#F05138",Dart:"#00B4AB",["Jupyter Notebook"]:"#DA5B0B",SCSS:"#c6538c",Dockerfile:"#384d54"};
  const lc = l => LANG[l] || "#8f8f8f";
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  /* ================= static config ================= */
  function fillStatic() {
    $("#year").textContent = "2026";
    $("#heroRole").textContent = C.role || "Developer";
    if (C.tagline) $("#heroTagline").textContent = C.tagline;
    $("#factLocation").textContent = C.location || "—";
    $("#factRole").textContent = C.currentRole || "—";
    $("#factEdu").textContent = C.education || "—";

    const L = C.links || {};
    const gh = L.github || `https://github.com/${C.githubUsername}`;
    $("#viewAllGh").href = gh;
    if (L.resume) $("#ctaResume").href = L.resume; else $("#ctaResume").style.display = "none";

    // email cta (copy)
    if (C.email) {
      $("#ctaEmailText").textContent = C.email;
      const cta = $("#ctaEmail");
      cta.href = `mailto:${C.email}`;
      cta.addEventListener("click", e => {
        if (navigator.clipboard) {
          e.preventDefault();
          navigator.clipboard.writeText(C.email).then(() => {
            cta.classList.add("copied");
            const t = $("#ctaEmailText"); const o = t.textContent;
            t.textContent = "Copied!"; setTimeout(() => { t.textContent = o; cta.classList.remove("copied"); }, 1200);
          });
        }
      });
      const ce = $("#contactEmail"); ce.textContent = C.email; ce.href = `mailto:${C.email}`;
    } else { $("#ctaEmail").style.display = "none"; }

    // socials row
    const items = [
      L.github   && { t:"github",   u:L.github,   n:"Github" },
      L.linkedin && { t:"linkedin", u:L.linkedin, n:"LinkedIn" },
      L.leetcode && { t:"leetcode", u:L.leetcode, n:"LeetCode" },
      L.codeforces && { t:"codeforces", u:L.codeforces, n:"Codeforces" },
      L.x        && { t:"x",        u:L.x,        n:"X" },
      L.medium   && { t:"medium",   u:L.medium,   n:"Medium" },
      L.peerlist && { t:"peerlist", u:L.peerlist, n:"Peerlist" },
      L.buymeacoffee && { t:"coffee", u:L.buymeacoffee, n:"Buy Me a Coffee" },
      L.website  && { t:"link",     u:L.website,  n:"Website" }
    ].filter(Boolean);
    const html = items.map(s => `<a class="chip-social" href="${esc(s.u)}" target="_blank" rel="noopener">${IC[s.t]||""}${esc(s.n)}</a>`).join("");
    $("#socials").innerHTML = html;
    $("#socials2").innerHTML = html;

    // resume embed + download
    if (L.resume) {
      $("#resumeObject").setAttribute("data", L.resume + "#toolbar=0&navpanes=0");
      $("#resumeDownload").href = L.resume;
      $("#resumeFallback").href = L.resume;
    } else { $("#resume").style.display = "none"; }

    // experience timeline
    $("#timeline").innerHTML = (C.experience || []).map(e => `
      <div class="titem">
        <div class="titem__dot"></div>
        <div class="titem__body">
          <div class="titem__head">
            <h4>${esc(e.role)}</h4>
            <span class="titem__when">${esc(e.when)}</span>
          </div>
          <div class="titem__org">${esc(e.org)} · ${esc(e.where)}</div>
          <ul>${(e.points||[]).map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
        </div>
      </div>`).join("");

    // research & patents
    $("#researchGrid").innerHTML = (C.research || []).map(r => `
      <div class="rcard${r.type==="Patent" ? " rcard--patent" : ""}">
        <div class="rcard__top">
          <span class="rcard__ic">${esc(r.icon||"📄")}</span>
          <span class="rcard__type">${esc(r.type)}</span>
        </div>
        <h4>${esc(r.title)}</h4>
        <div class="rcard__venue">${esc(r.venue)}</div>
        <p class="rcard__desc">${esc(r.desc||"")}</p>
      </div>`).join("");

    // achievements
    $("#achieveList").innerHTML = (C.achievements || []).map(a =>
      `<div class="ach"><span>${esc(a.icon||"⭐")}</span>${esc(a.text)}</div>`).join("");

    // tools + domains + certs
    $("#toolChips").innerHTML =
      (C.tools || []).map(t => `<span class="chip">${esc(t)}</span>`).join("") +
      (C.domains || []).map(t => `<span class="chip chip--domain">${esc(t)}</span>`).join("");
    $("#certsGrid").innerHTML = (C.certifications || []).map(c => `
      <div class="cert">
        <div class="cert__ic">${esc(c.icon || "🏅")}</div>
        <div>
          <h4>${esc(c.title)}</h4>
          <div class="cert__issuer">${esc(c.issuer || "")}</div>
          ${c.year ? `<span class="cert__year">${esc(c.year)}</span>` : ""}
          ${c.url ? `<br><a class="cert__verify" href="${esc(c.url)}" target="_blank" rel="noopener">Verify →</a>` : ""}
        </div>
      </div>`).join("");
  }


  /* ================= featured project cards ================= */
  const TECH_ICON = {  // simple-icons slugs (colored icons via CDN, hidden if offline)
    "python":"python","pytorch":"pytorch","tensorflow":"tensorflow","fastapi":"fastapi",
    "docker":"docker","flutter":"flutter","react":"react","javascript":"javascript",
    "typescript":"typescript","mongodb":"mongodb","mysql":"mysql","ollama":"ollama",
    "langchain":"langchain","opencv":"opencv","scikit-learn":"scikitlearn","node.js":"nodedotjs",
    "resnet50":"pytorch","cnn":"pytorch","llama 3.2":"ollama","mcp":"modelcontextprotocol",
    "computer vision":"opencv","html":"html5","css":"css3","c++":"cplusplus","java":"openjdk"
  };
  // deterministic generated cover art (no external calls): gradient + motif from title
  function coverArt(title) {
    let hsum = 0; for (const ch of title) hsum = (hsum * 31 + ch.charCodeAt(0)) % 997;
    const hues = [[16,36],[262,290],[152,180],[204,232],[338,8],[42,62]];
    const [h1,h2] = hues[hsum % hues.length];
    const initials = title.split(/[\s—-]+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="hsl(${h1},72%,52%)"/><stop offset="1" stop-color="hsl(${h2},80%,38%)"/>
      </linearGradient></defs>
      <rect width="800" height="420" fill="url(#g)"/>
      <g stroke="rgba(255,255,255,.16)" stroke-width="1.4" fill="none">
        <path d="M0 330 L160 250 L330 300 L520 210 L800 280"/>
        <path d="M0 120 L220 180 L430 90 L640 160 L800 80"/>
        <circle cx="160" cy="250" r="4.5" fill="rgba(255,255,255,.5)" stroke="none"/>
        <circle cx="430" cy="90" r="4.5" fill="rgba(255,255,255,.5)" stroke="none"/>
        <circle cx="520" cy="210" r="4.5" fill="rgba(255,255,255,.5)" stroke="none"/>
      </g>
      <rect x="40" y="150" width="150" height="120" rx="18" fill="rgba(0,0,0,.28)"/>
      <text x="115" y="230" font-family="system-ui,sans-serif" font-size="56" font-weight="800"
            fill="#fff" text-anchor="middle">${initials}</text>
    </svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }
  function coverFor(f, repo) {
    if (f.cover) return { src: f.cover, fb: coverArt(f.title) };
    const live = f.live || (repo && repo.homepage);
    if (live) return { src: `https://s.wordpress.com/mshots/v1/${encodeURIComponent(live)}?w=800`, fb: coverArt(f.title) };
    if (repo) return { src: `https://opengraph.githubassets.com/1/${C.githubUsername}/${repo.name}`, fb: coverArt(f.title) };
    return { src: coverArt(f.title), fb: "" };
  }
  function techIcons(list) {
    return (list || []).map(t => {
      const slug = TECH_ICON[t.toLowerCase()];
      return slug
        ? `<span class="ticon" title="${esc(t)}"><img src="https://cdn.simpleicons.org/${slug}" alt="${esc(t)}" loading="lazy" onerror="this.parentNode.outerHTML='<span class=\'tchip\'>${esc(t)}</span>'"></span>`
        : `<span class="tchip">${esc(t)}</span>`;
    }).join("");
  }
  function renderFeatured() {
    const feats = C.featuredProjects || [];
    const byName = {}; state.repos.forEach(r => byName[r.name.toLowerCase()] = r);
    const cards = feats.map(f => {
      const repo = f.match ? byName[f.match.toLowerCase()] : null;
      const live = f.live || (repo && repo.homepage) || "";
      return { f, repo, live };
    });
    // deployed first, keep config order otherwise
    cards.sort((a, b) => (b.live ? 1 : 0) - (a.live ? 1 : 0));
    $("#featuredGrid").innerHTML = cards.map(({ f, repo, live }) => {
      const cov = coverFor(f, repo);
      const gh = repo ? repo.html_url : (f.match ? `https://github.com/${C.githubUsername}/${f.match}` : `https://github.com/${C.githubUsername}`);
      const status = f.status || (live ? "All Systems Operational" : "");
      return `
      <article class="fcard">
        <a class="fcard__cover" href="${esc(live || gh)}" target="_blank" rel="noopener">
          <img src="${esc(cov.src)}" alt="${esc(f.title)} preview" loading="lazy"
               ${cov.fb ? `onerror="this.onerror=null;this.src='${cov.fb}'"` : ""}>
        </a>
        <div class="fcard__body">
          <div class="fcard__toprow">
            <h3>${esc(f.title)}</h3>
            <span class="fcard__links">
              ${live ? `<a href="${esc(live)}" target="_blank" rel="noopener" title="Live site">${IC.ext}</a>` : ""}
              <a href="${esc(gh)}" target="_blank" rel="noopener" title="Source">${IC.github}</a>
            </span>
          </div>
          <p class="fcard__desc">${esc(f.desc || (repo && repo.description) || "")}</p>
          <div class="fcard__techlabel">Technologies</div>
          <div class="fcard__tech">${techIcons(f.tech)}</div>
          <div class="fcard__foot">
            ${status ? `<span class="fstatus"><i></i>${esc(status)}</span>` : "<span></span>"}
            <a class="fdetails" href="${esc(live || gh)}" target="_blank" rel="noopener">View Details <span>&rarr;</span></a>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ================= GitHub repos ================= */
  const state = { repos: [], lang: "All", q: "", sort: "featured", liveOnly: false };

  async function loadRepos() {
    try {
      const [u, r] = await Promise.all([
        fetch(`https://api.github.com/users/${C.githubUsername}`),
        fetch(`https://api.github.com/users/${C.githubUsername}/repos?per_page=100&sort=updated`)
      ]);
      if (u.ok) fillProfile(await u.json());
      if (!r.ok) throw 0;
      let repos = await r.json();
      if (!C.showForks) repos = repos.filter(x => !x.fork);
      const hide = new Set((C.hideRepos || []).map(x => x.toLowerCase()));
      repos = repos.filter(x => !hide.has(x.name.toLowerCase()));
      state.repos = repos;
      renderFeatured();
      buildLangSkills(repos);
      buildLangFilter(repos);
      applyFilters();
    } catch { renderFeatured(); repoError(); }
  }
  function fillProfile(u) {
    if (u.avatar_url) { const b = `url(${u.avatar_url})`; $("#navAvatar").style.backgroundImage = b; $("#heroAvatar").style.backgroundImage = b; }
    $("#aboutBio").textContent = u.bio || `${C.name} — ${C.role}. Building things on GitHub.`;
    if (u.location) $("#factLocation").textContent = u.location;
  }
  function buildLangSkills(repos) {
    const n = {}; repos.forEach(r => { if (r.language) n[r.language] = (n[r.language]||0)+1; });
    const total = Object.values(n).reduce((a,b)=>a+b,0)||1;
    const sorted = Object.entries(n).sort((a,b)=>b[1]-a[1]);
    $("#langChips").innerHTML = sorted.map(([l,c]) =>
      `<span class="chip"><span class="dot" style="background:${lc(l)}"></span>${esc(l)}<span class="pct">${Math.round(c/total*100)}%</span></span>`
    ).join("") || `<span class="muted">No language data.</span>`;
  }
  function buildLangFilter(repos) {
    const hasLive = repos.some(r => r.homepage);
    const langs = [...new Set(repos.map(r=>r.language).filter(Boolean))].sort();
    const liveBtn = hasLive ? `<button class="lang-pill live-toggle${state.liveOnly?" active":""}" id="liveToggle" title="Show only projects with a live demo">&#9679; Live demos</button>` : "";
    const pills = ["All",...langs].map(l =>
      `<button class="lang-pill${state.lang===l?" active":""}" data-lang="${esc(l)}">${esc(l)}</button>`).join("");
    $("#langFilter").innerHTML = liveBtn + pills;
    $$('#langFilter .lang-pill[data-lang]').forEach(p => p.onclick = () => {
      state.lang = p.dataset.lang;
      $$('#langFilter .lang-pill[data-lang]').forEach(x => x.classList.toggle("active", x===p));
      applyFilters();
    });
    const lt = $("#liveToggle");
    if (lt) lt.onclick = () => { state.liveOnly = !state.liveOnly; lt.classList.toggle("active", state.liveOnly); applyFilters(); };
  }
  // "best-first" heuristic: deployed projects, then stars, then forks
  const score = r => (r.homepage ? 1e6 : 0) + r.stargazers_count*1000 + (r.forks_count||0)*10 + (r.description?5:0);
  function applyFilters() {
    let list = [...state.repos];
    if (state.liveOnly) list = list.filter(r => r.homepage);
    if (state.lang !== "All") list = list.filter(r => r.language === state.lang);
    if (state.q) { const q = state.q.toLowerCase();
      list = list.filter(r => r.name.toLowerCase().includes(q) || (r.description||"").toLowerCase().includes(q) || (r.topics||[]).some(t=>t.includes(q))); }
    const s = state.sort;
    list.sort((a,b) =>
        s==="stars"   ? b.stargazers_count-a.stargazers_count
      : s==="name"    ? a.name.localeCompare(b.name)
      : s==="created" ? new Date(b.created_at)-new Date(a.created_at)
      : s==="updated" ? new Date(b.pushed_at)-new Date(a.pushed_at)
      :                 score(b)-score(a));   // featured (default)
    const featNames = new Set((C.featuredProjects||[]).map(f=>(f.match||"").toLowerCase()).filter(Boolean));
    list = list.filter(r => !featNames.has(r.name.toLowerCase()));
    const pin = (C.pinnedRepos||[]).map(x=>x.toLowerCase());
    if (pin.length) list.sort((a,b)=>pin.indexOf(b.name.toLowerCase())-pin.indexOf(a.name.toLowerCase()));
    const mc = $("#moreCount"); if (mc) mc.textContent = `(${list.length})`;
    render(list);
  }
  function render(list) {
    $("#projectsEmpty").hidden = list.length > 0;
    $("#projectsGrid").innerHTML = list.map(r => `
      <article class="pcard${r.homepage ? " pcard--live" : ""}">
        <div class="pcard__top">
          <a class="pcard__name" href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
          ${r.homepage
            ? `<a class="badge-live" href="${esc(r.homepage)}" target="_blank" rel="noopener" title="Open live demo">&#9679; Live ${IC.ext}</a>`
            : `<a class="pcard__ext" href="${esc(r.html_url)}" target="_blank" rel="noopener" aria-label="Source">${IC.github}</a>`}
        </div>
        <p class="pcard__desc">${esc(r.description || "No description provided.")}</p>
        <div class="pcard__meta">
          ${r.language ? `<span class="m"><span class="dot" style="background:${lc(r.language)}"></span>${esc(r.language)}</span>` : ""}
          <span class="m">${IC.star}${r.stargazers_count}</span>
          <span class="m">${IC.fork}${r.forks_count}</span>
          ${r.homepage ? `<a class="m pcard__code" href="${esc(r.html_url)}" target="_blank" rel="noopener">${IC.github} Code</a>` : ""}
        </div>
      </article>`).join("");
  }
  function repoError() {
    $("#projectsGrid").innerHTML = `<a class="pcard" href="https://github.com/${esc(C.githubUsername)}" target="_blank" rel="noopener">
      <div class="pcard__top"><span class="pcard__name">Open GitHub</span><span class="pcard__ext">${IC.ext}</span></div>
      <p class="pcard__desc">GitHub API is rate-limited (60/hr per IP). Refresh shortly, or view everything on GitHub.</p></a>`;
    $("#langChips").innerHTML = `<span class="muted">Language stats unavailable.</span>`;
  }

  /* ================= contribution graph ================= */
  async function loadContrib() {
    const grid = $("#contribGrid"), months = $("#contribMonths");
    try {
      // Free public API that returns real GitHub contributions as JSON (runs client-side).
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${C.githubUsername}?y=last`);
      if (!res.ok) throw 0;
      const data = await res.json();
      const days = data.contributions || [];
      if (!days.length) throw 0;
      const total = days.reduce((a,d)=>a+d.count,0);
      renderContrib(days);
      const yr = days.length ? new Date(days[days.length-1].date).getFullYear() : "";
      $("#contribCount").innerHTML = `<strong style="color:var(--heading)">${total.toLocaleString()}</strong> contributions in the last year on GitHub`;
    } catch {
      // Fallback: build a graph from repo push activity so the section still looks alive.
      buildFallbackGraph();
    }
  }
  function levelFor(c, max) {
    if (!c) return 0; const q = c / (max || 1);
    return q > .66 ? 4 : q > .4 ? 3 : q > .15 ? 2 : 1;
  }
  function renderContrib(days) {
    const grid = $("#contribGrid"), monthsEl = $("#contribMonths");
    const max = days.reduce((m,d)=>Math.max(m,d.count),0);
    // pad start so first cell aligns to a Sunday row
    const first = new Date(days[0].date);
    const pad = first.getDay();
    let cells = "";
    for (let i=0;i<pad;i++) cells += `<span class="cell"></span>`;
    let monthMarks = [];
    days.forEach((d,i) => {
      const dt = new Date(d.date);
      const col = Math.floor((i + pad) / 7);
      if (dt.getDate() <= 7) monthMarks.push({ col, m: MONTHS[dt.getMonth()] });
      cells += `<span class="cell l${levelFor(d.count,max)}" title="${d.count} on ${d.date}"></span>`;
    });
    grid.innerHTML = cells;
    // dedupe month labels by column
    const seen = new Set();
    monthsEl.innerHTML = monthMarks.filter(m => !seen.has(m.m) && seen.add(m.m))
      .map(m => `<span style="grid-column:${m.col+1}">${m.m}</span>`).join("");
  }
  function buildFallbackGraph() {
    // 53 weeks * 7 days, seeded from repo pushed_at dates (deterministic, no Math.random).
    const grid = $("#contribGrid"), monthsEl = $("#contribMonths");
    const buckets = new Array(371).fill(0);
    const now = new Date("2026-07-02");
    state.repos.forEach(r => {
      [r.pushed_at, r.created_at, r.updated_at].forEach(d => {
        if (!d) return;
        const days = Math.floor((now - new Date(d)) / 86400000);
        if (days >= 0 && days < 371) buckets[370 - days] += 2 + (r.stargazers_count>0?2:0);
      });
    });
    const max = Math.max(1, ...buckets);
    let cells = "", monthMarks = [];
    for (let i=0;i<371;i++) {
      const dt = new Date(now - (370-i)*86400000);
      const col = Math.floor(i/7);
      if (dt.getDate() <= 7) monthMarks.push({col, m: MONTHS[dt.getMonth()]});
      cells += `<span class="cell l${levelFor(buckets[i],max)}"></span>`;
    }
    grid.innerHTML = cells;
    const seen = new Set();
    monthsEl.innerHTML = monthMarks.filter(m=>!seen.has(m.m)&&seen.add(m.m)).map(m=>`<span style="grid-column:${m.col+1}">${m.m}</span>`).join("");
    $("#contribCount").innerHTML = `Activity across <strong style="color:var(--heading)">${state.repos.length}</strong> repositories on GitHub`;
  }

  /* ================= UI ================= */
  function wireUI() {
    const root = document.documentElement, tt = $("#themeToggle");
    const saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
    const sync = () => tt.innerHTML = root.getAttribute("data-theme")==="light" ? "&#9728;" : "&#9790;";
    sync();
    tt.onclick = () => { const n = root.getAttribute("data-theme")==="light"?"dark":"light"; root.setAttribute("data-theme",n); localStorage.setItem("theme",n); sync(); };

    const nav = $("#nav");
    window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

    let t; $("#projSearch").addEventListener("input", e => { clearTimeout(t); t = setTimeout(()=>{ state.q = e.target.value.trim(); applyFilters(); }, 160); });
    $("#projSort").addEventListener("change", e => { state.sort = e.target.value; applyFilters(); });
  }



  /* ================= LeetCode card (stats + heatmap) ================= */
  function loadLeetCode() {
    const img = $("#lcCard");
    if (!img) return;
    const u = C.leetcodeUsername;
    if (!u) { $("#leetcode").style.display = "none"; return; }
    const link = (C.links && C.links.leetcode) || `https://leetcode.com/u/${u}/`;
    $("#lcLink").href = link;
    const src = () => {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      return `https://leetcard.jacoblin.cool/${u}?theme=${light ? "light" : "dark"}&font=Inter&ext=heatmap&border=0&radius=14`;
    };
    img.src = src();
    img.onerror = () => { $("#leetcode").innerHTML =
      `<div class="lcfoot"><span>LeetCode stats unavailable right now.</span><a href="${link}" target="_blank" rel="noopener">View profile &rarr;</a></div>`; };
    // refresh card when theme toggles
    new MutationObserver(() => { img.src = src(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  /* ================= animated wireframe mesh background ================= */
  function startMesh() {
    const cv = $("#bgMesh");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W, H, pts = [], polys = [];
    const N = () => Math.min(70, Math.floor(innerWidth / 22));
    function resize() {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      pts = Array.from({ length: N() }, () => ({
        x: Math.random()*W, y: Math.random()*H,
        vx: (Math.random()-.5)*.25, vy: (Math.random()-.5)*.25
      }));
      // floating wireframe cubes
      polys = Array.from({ length: 4 }, (_, i) => ({
        x: (i+0.6)/4.2*W, y: (i%2 ? .22 : .72)*H, s: 34+i*16,
        rx: Math.random()*Math.PI, ry: Math.random()*Math.PI,
        vrx: .0016+i*.0005, vry: .0021-i*.0003, vy: .06+(i%2)*.04
      }));
    }
    const VERTS = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const EDGES = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    function line() {
      return document.documentElement.getAttribute("data-theme")==="light" ? "26,26,26" : "232,232,234";
    }
    function draw() {
      ctx.clearRect(0,0,W,H);
      const c = line();
      // node mesh
      for (const p of pts) {
        if (!reduced) { p.x += p.vx; p.y += p.vy;
          if (p.x<0||p.x>W) p.vx*=-1; if (p.y<0||p.y>H) p.vy*=-1; }
        ctx.fillStyle = `rgba(${c},.14)`;
        ctx.fillRect(p.x-1, p.y-1, 2, 2);
      }
      for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) {
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=dx*dx+dy*dy;
        if (d < 150*150) {
          ctx.strokeStyle = `rgba(${c},${(1-d/(150*150))*.075})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke();
        }
      }
      // wireframe cubes
      for (const o of polys) {
        if (!reduced) { o.rx+=o.vrx; o.ry+=o.vry; o.y-=o.vy; if (o.y < -80) o.y = H+80; }
        const cr=Math.cos(o.rx), sr=Math.sin(o.rx), cy2=Math.cos(o.ry), sy2=Math.sin(o.ry);
        const proj = VERTS.map(([x,y,z]) => {
          let X=x*cy2+z*sy2, Z=-x*sy2+z*cy2, Y=y*cr-Z*sr; Z=y*sr+Z*cr;
          const f = 3/(3.8+Z);
          return [o.x+X*o.s*f, o.y+Y*o.s*f];
        });
        ctx.strokeStyle = `rgba(${c},.10)`; ctx.lineWidth = 1.1;
        for (const [a,b] of EDGES) { ctx.beginPath(); ctx.moveTo(proj[a][0],proj[a][1]); ctx.lineTo(proj[b][0],proj[b][1]); ctx.stroke(); }
        ctx.lineWidth = 1;
      }
      if (!reduced) requestAnimationFrame(draw);
    }
    resize(); addEventListener("resize", () => { resize(); if (reduced) draw(); });
    draw();
  }

  /* ================= wandering mascot ================= */
  function startMascot() {
    const m = $("#mascot");
    if (!m || matchMedia("(prefers-reduced-motion: reduce)").matches) { if (m) m.style.display="none"; return; }
    let x = innerWidth * 0.8, y = innerHeight * 0.75, tx = x, ty = y;
    let mode = "walk", modeUntil = 0, dir = 1;
    const speed = 1.1;
    const pick = () => {
      const M = 70;
      tx = M + Math.random() * (innerWidth - 2*M);
      ty = M + Math.random() * (innerHeight - 2*M);
    };
    pick();
    m.addEventListener("click", () => {
      m.classList.add("jump");
      const h = m.querySelector(".mascot__heart"); h.style.opacity = 1;
      setTimeout(() => { m.classList.remove("jump"); h.style.opacity = 0; }, 900);
      mode = "walk"; pick();
    });
    // occasionally flee from the cursor if it gets close
    addEventListener("mousemove", e => {
      const dx = e.clientX - x, dy = e.clientY - y, d = Math.hypot(dx,dy);
      if (d < 70 && mode !== "flee") { mode = "flee"; tx = x - dx*4; ty = y - dy*4; modeUntil = performance.now()+900; }
    }, { passive:true });
    function tick(t) {
      if (mode === "sleep") {
        if (t > modeUntil) { mode = "walk"; m.querySelector(".mascot__zzz").style.opacity = 0; pick(); }
      } else {
        const dx = tx - x, dy = ty - y, d = Math.hypot(dx,dy);
        if (d < 4) {
          if (mode === "flee") { mode = "walk"; pick(); }
          else if (Math.random() < 0.35) { mode = "sleep"; modeUntil = t + 2500 + Math.random()*3500; m.querySelector(".mascot__zzz").style.opacity = 1; }
          else pick();
        } else {
          const s = mode === "flee" ? speed*2.6 : speed;
          x += dx/d*s; y += dy/d*s;
          dir = dx < 0 ? -1 : 1;
        }
        // clamp inside viewport
        x = Math.max(30, Math.min(innerWidth-30, x));
        y = Math.max(30, Math.min(innerHeight-30, y));
      }
      m.style.transform = `translate(${x-28}px, ${y-28}px) scaleX(${dir})`;
      m.classList.toggle("walking", mode !== "sleep");
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    addEventListener("resize", pick);
  }

  document.addEventListener("DOMContentLoaded", async () => {
    startMesh();
    startMascot();
    loadLeetCode();
    fillStatic();
    wireUI();
    await loadRepos();   // repos first (fallback graph may use them)
    loadContrib();
  });
})();
