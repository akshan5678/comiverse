import{b as s,s as u,c as p,u as m,d as v,f as d,e as b}from"./ui-BnIxvRpo.js";const r=document.querySelector("[data-cart-body]"),i=document.querySelector("[data-cart-empty]"),l=document.querySelector("[data-cart-totals]"),f=document.querySelector("[data-checkout]"),y=document.querySelector("[data-checkout-message]"),g=()=>{if(!r||!i)return;const n=s();if(!n.length){r.innerHTML="",i.hidden=!1,l.hidden=!0;return}i.hidden=!0,l.hidden=!1,r.innerHTML=n.map(t=>`
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:1rem;">
              <img src="${t.coverImg}" alt="${t.title}" width="60" height="90" />
              <div>
                <strong>${t.title}</strong>
                <p class="card-meta">${t.publisher}</p>
              </div>
            </div>
          </td>
          <td>${d(t.price)}</td>
          <td>
            <div class="cart-item-actions">
              <button class="qty-btn" data-action="decrement" data-id="${t.id}">-</button>
              <span>${t.quantity}</span>
              <button class="qty-btn" data-action="increment" data-id="${t.id}">+</button>
            </div>
          </td>
          <td>${d(t.price*t.quantity)}</td>
          <td>
            <button class="btn btn-secondary" data-action="remove" data-id="${t.id}">Remove</button>
          </td>
        </tr>
      `).join("");const e=b(n);l.innerHTML=`
    <div class="cart-totals">
      <div class="meta-row"><span>Subtotal</span><strong>${d(e.subtotal)}</strong></div>
      <div class="meta-row"><span>Tax (7%)</span><strong>${d(e.tax)}</strong></div>
      <div class="meta-row"><span>Total</span><strong>${d(e.total)}</strong></div>
    </div>
  `},h=n=>{const e=n.target.closest("button[data-action]");if(!e)return;const{action:t,id:a}=e.dataset;if(t==="increment"){const o=s().find(c=>c.id===a)?.quantity||0;m(a,o+1)}if(t==="decrement"){const o=s().find(c=>c.id===a)?.quantity||0;o<=1?v(a):m(a,o-1)}t==="remove"&&v(a)};r?.addEventListener("click",h);window.addEventListener("cart:update",g);window.addEventListener("DOMContentLoaded",g);f?.addEventListener("click",()=>{if(!s().length){u("Add items before checking out");return}p(),u("Thanks for your simulated order!"),y&&(y.textContent="Order confirmed! We'll beam the comics straight to your device.")});
