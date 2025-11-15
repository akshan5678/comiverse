import{g as i,f as n,a as s,s as c,r as l}from"./ui-BnIxvRpo.js";import{g as u,C as m}from"./comics-Dosy8CFU.js";const t=document.querySelector("[data-detail-root]"),g=()=>{if(!t)return;const o=i("id"),e=u(o);if(!e){t.innerHTML=`
      <div class="catalog-empty">
        <p>We couldn't find that issue. Try returning to the <a href="browse.html">catalog</a>.</p>
      </div>
    `;return}t.querySelector("[data-detail-title]").textContent=e.title,t.querySelector("[data-detail-description]").textContent=e.description,t.querySelector("[data-detail-price]").textContent=n(e.price),t.querySelector("[data-detail-cover]").src=e.coverImg,t.querySelector("[data-detail-cover]").alt=`Cover of ${e.title}`,t.querySelector("[data-detail-meta]").innerHTML=`
    <div class="meta-row"><strong>Publisher:</strong> ${e.publisher}</div>
    <div class="meta-row"><strong>Release:</strong> ${new Date(e.releaseDate).toLocaleDateString()}</div>
    <div class="meta-row"><strong>Characters:</strong> ${e.characters.join(", ")}</div>
    <div class="meta-row"><strong>Genres:</strong> ${e.genre.join(", ")}</div>
  `,t.querySelector("[data-add-to-cart]").addEventListener("click",()=>{s(e,1),c(`${e.title} added to cart`)});const r=document.querySelector("[data-related]");if(r){const d=m.filter(a=>a.publisher===e.publisher&&a.id!==e.id).slice(0,3);l(r,d)}};window.addEventListener("DOMContentLoaded",g);
