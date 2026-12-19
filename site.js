/* Shared helpers used by every page */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CONTACT_EMAIL='support@malachitesamples.uk';
const PREVIEW_COUNT=5;
const SERUM_NOTE='Some presets are built with custom wavetables.'; // shown on Serum preset pack pages
const REVIEWS_EMAIL='reviews@malachitesamples.uk';  // where buyers send reviews
const SUBMIT_EMAIL='music@malachitesamples.uk';    // where people send music made with the packs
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

/* ---- Reviews and music submissions ---- */
const mailto=(to,subject,body)=>`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
function renderReviews(key,name){
  const box=$('#reviews'); if(!box)return;
  const list=(typeof REVIEWS!=='undefined'&&REVIEWS[key])||[];
  const fmt=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
  const body=`Pack: ${name}\nYour first name (as it should appear):\nThe email you bought with:\nPayhip order number (from your receipt):\n\nYour review:\n`;
  box.innerHTML=`<h2>Reviews</h2>
  <p class="rv-note">Only people who have bought this pack can leave a review.</p>
  ${list.length?list.map(r=>`<blockquote class="review"><p>${esc(r.text)}</p><footer>${esc(r.name)}${fmt(r.date)?' · '+fmt(r.date):''}</footer></blockquote>`).join(''):'<p class="rv-empty">No reviews yet. Be the first to review this pack.</p>'}
  <div class="rv-write"><p>Bought ${esc(name)}? Email us your review from the address you bought with, and include your Payhip order number. We check every review against our orders before adding it.</p>
  <div class="actions"><a class="btn" href="${mailto(REVIEWS_EMAIL,'Review: '+name,body)}">Write a review</a><span class="soon">or write to <a href="mailto:${REVIEWS_EMAIL}">${REVIEWS_EMAIL}</a></span></div></div>`;
}
function fillSubmit(){
  const b=$('#submitBtn'); if(!b)return;
  b.href=mailto(SUBMIT_EMAIL,'Music submission','Track title:\nArtist name:\nWhich pack(s) did you use:\nLink to your track (SoundCloud, Dropbox, Google Drive, WeTransfer...):\nLinks you would like us to show (Instagram, Spotify...):\n\nI confirm this is my own music and I am happy for it to be shared on the Malachite site.\n');
  document.querySelectorAll('[data-submit-email]').forEach(a=>{a.href='mailto:'+SUBMIT_EMAIL;a.textContent=SUBMIT_EMAIL});
}

/* ---- Free packs (free.js must be loaded first) ---- */
const freeButton=f=>f.file?`<a class="btn solid" href="${esc(f.file)}" download>Download</a>`:f.payhip?`<a href="https://payhip.com/b/${esc(f.payhip)}" class="payhip-buy-button" data-theme="grey" data-product="${esc(f.payhip)}">Get it free</a>`:'<span class="soon">Coming soon</span>';
const freeCard=f=>`<article class="card"><img src="${esc(f.cover||'assets/mal-'+f.img+'.webp')}" alt="" loading="lazy"><div class="body"><span class="tag">Free</span><h3>${esc(f.name)}</h3><p>${esc(f.desc||'')}</p>${f.meta?`<span class="meta">${esc(f.meta)}</span>`:''}<div class="row"><span class="price">Free</span>${freeButton(f)}</div></div></article>`;
function renderFree(sel,limit){
  const box=$(sel); if(!box)return;
  const list=(typeof FREE_PACKS!=='undefined'?FREE_PACKS:[]).slice(0,limit||99);
  box.innerHTML=list.length?list.map(freeCard).join(''):'<div class="free-empty"><p>Free demo packs are coming soon. Check back shortly.</p></div>';
}

/* ---- Phone menu: the top bar tucks into a small side tab when you scroll; the tab opens a side menu ---- */
(function(){
  const hdr=document.querySelector('header'); if(!hdr)return;
  const root=document.documentElement;
  const phone=window.matchMedia?window.matchMedia('(max-width:700px),(max-height:480px) and (orientation:landscape)'):{matches:false};
  const items=[...hdr.querySelectorAll('nav a:not(.btn)')].map(a=>({href:a.getAttribute('href'),text:a.textContent.trim()}));
  items.splice(2,0,{href:'free.html',text:'Free packs'});            // Shop, Music, Free packs, Support
  const acct=hdr.querySelector('nav a.btn');

  const tab=document.createElement('button');
  tab.type='button'; tab.className='menu-tab'; tab.setAttribute('aria-label','Open menu'); tab.setAttribute('aria-expanded','false'); tab.setAttribute('aria-controls','side-menu');
  tab.innerHTML='<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>';
  const back=document.createElement('div'); back.className='menu-backdrop';
  const menu=document.createElement('div'); menu.id='side-menu'; menu.className='side-menu'; menu.setAttribute('role','navigation'); menu.setAttribute('aria-label','Menu');
  menu.innerHTML='<button type="button" class="menu-close" aria-label="Close menu">&times;</button>'
    +items.map(i=>`<a href="${esc(i.href)}">${esc(i.text)}</a>`).join('')
    +(acct?`<a class="btn" href="${esc(acct.getAttribute('href'))}">${esc(acct.textContent.trim())}</a>`:'');
  document.body.append(tab,back,menu);
  const close=menu.querySelector('.menu-close');

  let open=false, savedY=0;
  function setOpen(on){
    if(on===open)return; open=on;
    if(on){ savedY=window.scrollY||0; document.body.style.top=(-savedY)+'px'; root.classList.add('menu-open'); }
    else { root.classList.remove('menu-open'); document.body.style.top='';
           const b=root.style.scrollBehavior; root.style.scrollBehavior='auto'; window.scrollTo(0,savedY); root.style.scrollBehavior=b; }
    tab.setAttribute('aria-expanded',String(on));
    if(on) close.focus(); else tab.focus({preventScroll:true});
  }
  tab.addEventListener('click',()=>setOpen(true));
  close.addEventListener('click',()=>setOpen(false));
  back.addEventListener('click',()=>setOpen(false));
  menu.addEventListener('click',e=>{ if(e.target.closest('a')){ open=false; root.classList.remove('menu-open'); document.body.style.top=''; const b=root.style.scrollBehavior; root.style.scrollBehavior='auto'; window.scrollTo(0,savedY); root.style.scrollBehavior=b; tab.setAttribute('aria-expanded','false'); } });
  document.addEventListener('keydown',e=>{
    if(!open)return;
    if(e.key==='Escape'){setOpen(false);return}
    if(e.key==='Tab'){ const f=[...menu.querySelectorAll('button,a')]; const first=f[0], last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()} else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()} }
  });
  if(phone.addEventListener)phone.addEventListener('change',()=>{ if(!phone.matches)setOpen(false) });

  /* collapse the top bar after a little scrolling; bring it back at the top of the page */
  let collapsed=false;
  function onScroll(){
    if(open)return;                                   // the page is locked while the menu is open
    const y=window.scrollY||0;
    if(!collapsed&&y>80){collapsed=true;root.classList.add('nav-collapsed')}
    else if(collapsed&&y<20){collapsed=false;root.classList.remove('nav-collapsed')}
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
