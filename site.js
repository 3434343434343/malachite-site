/* Shared helpers used by every page */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CONTACT_EMAIL='support@malachitesamples.uk';
const PREVIEW_COUNT=5;
const STORE_URL='https://payhip.com/MalachiteSamplesUK'; // your Payhip store, used by the 'multiple packs' links
const CATEGORIES={serum:'Serum',samples:'Audio samples',loops:'Loops',wavetables:'Wavetables'};
const slug=p=>p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const productUrl=p=>'product-'+slug(p)+'.html';

const buy=p=>p.payhip
  ?`<a href="https://payhip.com/b/${p.payhip}" class="payhip-buy-button" data-theme="grey" data-product="${p.payhip}">Buy Now</a>`
  :'<span class="soon">Coming soon</span>';

/* Fill in support email links */
function fillEmails(){document.querySelectorAll('[data-email]').forEach(a=>{a.href='mailto:'+CONTACT_EMAIL;a.textContent=CONTACT_EMAIL})}

/* If an audio file isn't in the folder yet: 'data-soon' players show 'Preview coming soon', other players are hidden */
function audioFallbacks(){document.querySelectorAll('audio').forEach(a=>a.addEventListener('error',()=>{
  if('soon' in a.dataset){const m=document.createElement('span');m.className='soon';m.textContent='Preview coming soon';a.replaceWith(m)}else a.remove()
}))}

/* ---- Music helpers (tracks.js must be loaded first) ---- */
const trackUrl=t=>'track.html?id='+encodeURIComponent(t.id);
const trackImg=t=>t.cover||`assets/mal-${t.img}.webp`;
const findPack=name=>PRODUCTS.find(x=>x.name.toLowerCase()===String(name).toLowerCase());
const packLink=name=>{const p=findPack(name);return p?`<a href="${productUrl(p)}">${esc(p.name)}</a>`:esc(name)};
const madeWith=t=>(t.packs||[]).map(packLink).join(', ');
const trackRow=t=>`<div class="track"><a href="${trackUrl(t)}" aria-label="Open ${esc(t.title)}"><img src="${esc(trackImg(t))}" alt="" loading="lazy"></a>
  <div><h3><a href="${trackUrl(t)}">${esc(t.title)}</a></h3><p>Made with ${madeWith(t)}</p></div><audio controls preload="metadata" data-soon src="${esc(t.src)}"></audio></div>`;
