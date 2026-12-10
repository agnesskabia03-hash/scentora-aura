// ===== Scentora Aura shop code: header, filters, product page, cart helpers =====
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ls={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const P=ROWS.map(r=>({id:r[0],c:r[1],n:r[2],p:r[3],sc:r[4],s:r[5],b:r[6],d:r[7],t:r[8]}));
const MULT={30:1,50:1.4,100:1.9}, RANGES=[[0,70,'Under $70'],[70,90,'$70 – $90'],[90,100,'$90 – $100'],[100,999,'Over $100']];
const sizes=p=>p.s?p.s.split(',').map(Number):[];
const price=(p,s)=>s?Math.round(p.p*MULT[s]):p.p;
const money=n=>'$'+Number(n).toFixed(2);
const seed=p=>[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0);
const wish=()=>ls.get('sa_wish',[]), cart=()=>ls.get('sa_cart',[]);
function count(){const n=cart().reduce((a,i)=>a+i.q,0),e=$('#cc');if(e)e.textContent=n;}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),1800);}
function addToCart(id,size,q){const c=cart(),i=c.find(x=>x.id==id&&x.s==size);if(i)i.q+=q;else c.push({id,s:size,q});ls.set('sa_cart',c);count();toast('Added to cart ✓');}
function toggleWish(id){let w=wish();w=w.includes(id)?w.filter(x=>x!=id):[...w,id];ls.set('sa_wish',w);return w.includes(id);}

function layout(){
  $('#site-header').innerHTML=`<div class="topbar"><div class="wrap"><span>✦ Free shipping on orders over $100</span><span class="hide-sm">Luxury fragrances for every moment</span></div></div>
  <header class="site-header"><div class="wrap header-row">
    <form class="search" role="search" id="sf"><input type="search" id="q" placeholder="Search" aria-label="Search"></form>
    <a class="logo" href="index.html"><span class="logo-star">✦</span><span class="logo-name">SCENTORA AURA</span><small>MORE THAN A FRAGRANCE</small></a>
    <div class="icons"><a href="#" aria-label="Account">👤</a><a href="#" aria-label="Wishlist">♡</a><a href="#" aria-label="Cart">🛍<sup id="cc">0</sup></a></div></div>
  <nav class="main-nav" aria-label="Main"><a href="collection.html?c=her">For Her</a><a href="collection.html?c=him">For Him</a><a href="collection.html?c=kids">Kids</a><a href="collection.html?c=unisex">Unisex</a><a href="collection.html?c=home">Home</a><a href="index.html#gifts">Gift</a><a href="index.html#about">About Us</a><a href="index.html#contact">Contact</a></nav></header>`;
  $('#site-footer').innerHTML='<footer><p>&copy; 2026 Scentora Aura. All rights reserved.</p></footer>';
  $('#sf').onsubmit=e=>{e.preventDefault();location.href='collection.html?c=all&q='+encodeURIComponent($('#q').value);};
  count();
  document.addEventListener('click',e=>{
    const h=e.target.closest('.heart');
    if(h){const on=toggleWish(h.dataset.id);h.classList.toggle('on',on);toast(on?'Saved to wishlist ♥':'Removed from wishlist');return;}
    const a=e.target.closest('.add');
    if(a){const p=P.find(x=>x.id==a.dataset.id);addToCart(p.id,sizes(p)[0]||0,1);}
  });
}

function card(p){
  const n=30+seed(p)%95, from=sizes(p).length?'From ':'';
  return `<article class="product"><a class="thumb" href="product.html?id=${p.id}">${p.b?`<span class="badge${p.b=='BESTSELLER'?' gold':''}">${p.b}</span>`:''}<img src="images/${p.id}.jpeg" alt="${p.n}"></a>
  <button class="heart${wish().includes(p.id)?' on':''}" data-id="${p.id}" aria-label="Add to wishlist">♥</button>
  <div class="info"><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><p class="meta">${p.t.replace(/\|/g,' • ')}</p><p class="stars">★★★★★ <span>(${n})</span></p><p class="price">${from}${money(p.p)}</p><button class="btn add" data-id="${p.id}">Add to cart</button></div></article>`;
}

function collectionPage(){
  layout();
  const u=new URLSearchParams(location.search), key=u.get('c')||'her', term=(u.get('q')||'').trim().toLowerCase();
  const C=COLLECTIONS[key]||{name:'All Fragrances',title:'All Fragrances',text:term?'Results for “'+u.get('q')+'”':'Our full collection.',acc:'#4a3b52',plain:1};
  document.title=C.name+' | Scentora Aura'; document.body.style.setProperty('--acc',C.acc);
  const LIST=P.filter(p=>(!COLLECTIONS[key]||p.c==key)&&(!term||(p.n+' '+p.sc+' '+p.t).toLowerCase().includes(term)));
  const head=C.plain
    ?`${C.hero?`<img class="banner" src="images/${C.hero}" alt="${C.name} collection">`:''}<div class="wrap titleblock"><p class="eyebrow">${C.name}</p><h1>${C.title}</h1><p>${C.text}</p></div>`
    :`<section class="hero2" style="background-image:url(images/${C.hero});background-position:${C.pos}"><div class="wrap"><div class="hero-text"><p class="eyebrow">${C.name}</p><h1>${C.title}</h1><p>${C.text}</p><a class="btn" href="#shop">Explore all</a></div></div></section>`;
  const scents=[...new Set(LIST.map(p=>p.sc))].sort(), szs=[...new Set(LIST.flatMap(sizes))].sort((a,b)=>a-b);
  const box=(k,v,l)=>`<label><input type="checkbox" data-k="${k}" value="${v}"> ${l}</label>`;
  const side=`<div class="f-top"><strong>Shop by</strong><button class="link" id="reset">Reset</button></div>
    <h4>${C.group?'For':'Scent family'}</h4>${scents.map(s=>box('sc',s,s)).join('')}
    ${szs.length?'<h4>Size</h4>'+szs.map(s=>box('sz',s,s+'ml')).join(''):''}
    <h4>Price range</h4>${RANGES.map((r,i)=>box('pr',i,r[2])).join('')}<button class="btn" id="apply">Apply filters</button>`;
  $('#page').innerHTML=head+`<div class="wrap shop" id="shop"><aside class="filters">${side}</aside><section><div class="bar"><span id="cnt"></span><label>Sort by <select id="sort"><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="az">Name A–Z</option></select></label></div><div class="product-grid" id="grid"></div></section></div>`;
  const run=()=>{
    const chk=k=>$$('.filters input[data-k="'+k+'"]:checked').map(i=>i.value);
    const sc=chk('sc'), sz=chk('sz').map(Number), pr=chk('pr').map(Number);
    let L=LIST.filter(p=>(!sc.length||sc.includes(p.sc))&&(!sz.length||sizes(p).some(s=>sz.includes(s)))&&(!pr.length||pr.some(i=>p.p>=RANGES[i][0]&&p.p<RANGES[i][1])));
    const s=$('#sort').value;
    if(s=='lo')L.sort((a,b)=>a.p-b.p); if(s=='hi')L.sort((a,b)=>b.p-a.p); if(s=='az')L.sort((a,b)=>a.n.localeCompare(b.n));
    $('#grid').innerHTML=L.map(card).join('')||'<p>No fragrances match. Try changing your filters or search.</p>';
    $('#cnt').textContent=L.length+' products';
  };
  $$('.filters input,#sort').forEach(i=>i.onchange=run);
  $('#apply').onclick=()=>{run();$('#grid').scrollIntoView({behavior:'smooth'});};
  $('#reset').onclick=()=>{$$('.filters input').forEach(i=>i.checked=false);$('#sort').value='';run();};
  run();
}

function productPage(){
  layout();
  const id=new URLSearchParams(location.search).get('id'), p=P.find(x=>x.id==id)||P[0], C=COLLECTIONS[p.c], sz=sizes(p), t=p.t.split('|');
  let size=sz[0]||0, q=1;
  document.title=p.n+' | Scentora Aura'; document.body.style.setProperty('--acc',C.acc);
  const rate=(4.4+seed(p)%6/10).toFixed(1), n=30+seed(p)%95;
  const TABS={
    'Description':`<p>${p.d}</p><p>Crafted by Scentora Aura with premium ingredients. Vegan and cruelty free.</p>`,
    'Fragrance Notes':`<p><b>Top:</b> ${t[0]}</p><p><b>Heart:</b> ${t[1]}</p><p><b>Base:</b> ${t[2]}</p>`,
    'Ingredients':`<p>${C.group?'Alcohol-free formula, gentle on young skin. ':''}The full ingredient list is printed on the packaging.</p>`,
    'Shipping & Returns':'<p>Free shipping on orders over $100. Delivery takes 3–7 business days. Unopened items can be returned within 14 days.</p>',
    'Reviews':'<p><b>Amina K.</b> ★★★★★<br>Lasts all day and I always get compliments.</p><p><b>Daniel O.</b> ★★★★★<br>Beautiful packaging and a lovely scent.</p><p><small>Sample reviews.</small></p>'
  };
  $('#page').innerHTML=`<div class="wrap"><p class="crumbs"><a href="index.html">Home</a> › <a href="collection.html?c=${p.c}">${C.name}</a> › ${p.n}</p>
  <div class="pdp"><div class="pdp-img">${p.b?`<span class="badge gold">${p.b}</span>`:''}<img src="images/${p.id}.jpeg" alt="${p.n}"></div>
  <div><span class="chip">${C.name.toUpperCase()}</span><h1>${p.n}</h1><p class="stars">★★★★★ <strong>${rate}</strong> (${n} reviews)</p><p class="price" id="pr"></p><p>${p.d}</p>
  <div class="notes"><div><b>Top notes</b><br>${t[0]}</div><div><b>Heart notes</b><br>${t[1]}</div><div><b>Base notes</b><br>${t[2]}</div></div>
  ${sz.length?`<strong>Size</strong><div class="sizes">${sz.map(s=>`<button data-s="${s}">${s}ml</button>`).join('')}</div>`:`<p><strong>${C.group?'Includes a perfume, a body mist and a body spray.':'Includes a reed diffuser and a scented candle.'}</strong></p>`}
  <div class="buy"><div class="qty"><button id="mi" aria-label="Less">−</button><span id="qv">1</span><button id="pl" aria-label="More">+</button></div><button class="btn" id="add">Add to cart</button><button class="btn alt" id="wl"></button></div></div></div>
  <div class="tabs">${Object.keys(TABS).map(k=>`<button data-t="${k}">${k}</button>`).join('')}</div><div class="tab-body" id="tb"></div>
  <section class="more"><h2>You may also like</h2><div class="product-grid">${P.filter(x=>x.c==p.c&&x.id!=p.id).slice(0,5).map(card).join('')}</div></section></div>`;
  const show=()=>{$('#pr').textContent=money(price(p,size));$('#qv').textContent=q;$$('.sizes button').forEach(b=>b.classList.toggle('on',+b.dataset.s==size));$('#wl').textContent=wish().includes(p.id)?'♥ In wishlist':'♡ Add to wishlist';};
  $$('.sizes button').forEach(b=>b.onclick=()=>{size=+b.dataset.s;show();});
  $('#mi').onclick=()=>{q=Math.max(1,q-1);show();}; $('#pl').onclick=()=>{q++;show();};
  $('#add').onclick=()=>addToCart(p.id,size,q);
  $('#wl').onclick=()=>{toggleWish(p.id);show();};
  const tab=k=>{$('#tb').innerHTML=TABS[k];$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==k));};
  $$('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t)); tab('Description'); show();
}
