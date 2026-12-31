const $ = (selector, root=document) => root.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const imagePath = (project, file) => project.folder + file;

function renderCards() {
  const grid = $("#project-grid");
  if (!grid) return;
  grid.innerHTML = projects.map((p, i) => `
    <a class="project-card" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="card-image"><img src="${imagePath(p,p.images[0])}" alt="${escapeHTML(p.title)} screenshot" loading="lazy"><span class="card-index">0${i+1}</span><span class="card-open">↗</span></div>
      <div class="card-meta"><span>${escapeHTML(p.category)}</span><span>${p.images.length} SCREENS</span></div>
      <h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.summary)}</p>
      <div class="tag-row">${p.stack.slice(0,4).map(t=>`<span>${escapeHTML(t)}</span>`).join("")}</div>
    </a>`).join("");
}

function renderProject() {
  const root = $("#project-detail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = projects.find(item => item.id === id);
  if (!p) { root.innerHTML = '<a class="back-link" href="index.html">← Back to all projects</a><h1>Project not found</h1>'; return; }
  document.title = `${p.title} — Mohammadreza Nadirkhanloo`;
  root.innerHTML = `
    <a class="back-link" href="index.html#work">← Back to all projects</a>
    <div class="project-intro"><div class="eyebrow">${escapeHTML(p.category)}</div><h1>${escapeHTML(p.title)}<span class="muted">.</span></h1><p class="project-lead">${escapeHTML(p.summary)}</p></div>
    <div class="project-info"><div><span class="info-label">OVERVIEW</span><p>${escapeHTML(p.description)}</p></div><div><span class="info-label">MY CONTRIBUTION</span><p>${escapeHTML(p.contribution)}</p></div><div><span class="info-label">TECHNOLOGIES</span><div class="tag-row">${p.stack.map(t=>`<span>${escapeHTML(t)}</span>`).join("")}</div></div></div>
    <div class="gallery-heading"><div><div class="eyebrow">SELECTED SCREENS</div><h2>Project gallery<span class="muted">.</span></h2></div><span>${p.images.length} IMAGES</span></div>
    <div class="gallery-grid">${p.images.map((file,i)=>`<button class="gallery-image" data-index="${i}" aria-label="Open screenshot ${i+1}"><img src="${imagePath(p,file)}" alt="${escapeHTML(p.title)} screenshot ${i+1}" loading="lazy"><span>VIEW ↗</span></button>`).join("")}</div>`;
  setupLightbox(p);
}

function setupLightbox(project) {
  const box = $("#lightbox");
  if (!box) return;
  const img = $("img",box), count = $(".lightbox-count",box);
  let current = 0;
  const show = index => { current=(index+project.images.length)%project.images.length; img.src=imagePath(project,project.images[current]); img.alt=`${project.title} screenshot ${current+1}`; count.textContent=`${current+1} / ${project.images.length}`; box.classList.add("open"); box.setAttribute("aria-hidden","false"); };
  const close = () => { box.classList.remove("open"); box.setAttribute("aria-hidden","true"); };
  document.querySelectorAll(".gallery-image").forEach(btn=>btn.addEventListener("click",()=>show(Number(btn.dataset.index))));
  $(".lightbox-close",box).addEventListener("click",close);
  $(".lightbox-prev",box).addEventListener("click",()=>show(current-1));
  $(".lightbox-next",box).addEventListener("click",()=>show(current+1));
  box.addEventListener("click",e=>{if(e.target===box)close();});
  document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(current-1);if(e.key==="ArrowRight")show(current+1);});
}
renderCards(); renderProject();
const year=$("#year"); if(year) year.textContent=new Date().getFullYear();