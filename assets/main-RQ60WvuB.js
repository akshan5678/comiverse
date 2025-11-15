import{r as h}from"./ui-BnIxvRpo.js";import{f as b,n as f,l as y,C as p,p as $}from"./comics-Dosy8CFU.js";const d=b(),v=()=>{const a=document.querySelector("[data-carousel-track]"),r=document.querySelector("[data-carousel-dots]");if(!a||!r)return;a.innerHTML=d.map(e=>`
        <article class="carousel-slide">
          <div>
            <p class="badge">Featured</p>
            <h3>${e.title}</h3>
            <p>${e.description}</p>
            <div class="card-meta">
              <span>${e.publisher}</span>
              <span class="price-tag">$${e.price.toFixed(2)}</span>
            </div>
            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
              <a class="btn btn-primary" href="comic-detail.html?id=${e.id}">Read profile</a>
              <a class="btn btn-secondary" href="browse.html">Browse all</a>
            </div>
          </div>
          <img src="${e.coverImg}" alt="Featured comic ${e.title}" />
        </article>
      `).join(""),r.innerHTML=d.map((e,c)=>`<button aria-label="Go to slide ${c+1}" data-dot="${c}"></button>`).join("");const n=document.querySelector("[data-carousel-prev]"),l=document.querySelector("[data-carousel-next]"),s=Array.from(r.querySelectorAll("button"));let t=0,u;const o=e=>{t=(e+d.length)%d.length,a.style.transform=`translateX(-${t*100}%)`,s.forEach((c,m)=>c.classList.toggle("active",m===t))},i=()=>{clearInterval(u),u=setInterval(()=>o(t+1),7e3)};n?.addEventListener("click",()=>{o(t-1),i()}),l?.addEventListener("click",()=>{o(t+1),i()}),s.forEach(e=>e.addEventListener("click",()=>{o(Number(e.dataset.dot)),i()})),o(0),i()},S=()=>{h(document.querySelector("[data-new-releases]"),f()),h(document.querySelector("[data-popular]"),$());const a=document.querySelector("[data-publisher-spotlights]");if(a){const r=y().map(n=>{const l=p.filter(t=>t.publisher===n),s=l.slice(0,2).map(t=>t.title).join(" • ");return`
        <article class="publisher-card">
          <p class="badge">${n}</p>
          <h3>${l.length} titles</h3>
          <p>${s}</p>
          <a class="btn btn-secondary" href="browse.html?publisher=${encodeURIComponent(n)}">Explore publisher</a>
        </article>
      `});a.innerHTML=r.join("")}},g=()=>{const a=document.querySelector("[data-hero-stats]");if(!a)return;const r=p.length,n=new Set(p.map(s=>s.publisher)).size,l=new Set(p.flatMap(s=>s.characters)).size;a.innerHTML=`
    <li><span>${r}</span>Total issues</li>
    <li><span>${n}</span>Publishers</li>
    <li><span>${l}</span>Iconic heroes</li>
  `};window.addEventListener("DOMContentLoaded",()=>{v(),S(),g()});
