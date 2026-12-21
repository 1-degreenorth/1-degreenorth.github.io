
// Indicative reference rates checked 21 Dec 2026 (MAS noon for USD/EUR/GBP/CNY/JPY/MYR).
const RATES={SGD:1,USD:0.7679,EUR:0.7189,GBP:0.6007,JPY:124.21,CNY:5.1493,HKD:5.99,AUD:1.1877,MYR:3.217,THB:24.8};
const SYMBOLS={SGD:'S$',USD:'US$',EUR:'€',GBP:'£',JPY:'¥',CNY:'¥',HKD:'HK$',AUD:'A$',MYR:'RM',THB:'฿'};
let currency=localStorage.getItem('north-currency')||'SGD';
function fmt(sgd){const v=sgd*(RATES[currency]||1);const dec=['JPY','CNY','THB'].includes(currency)?0:2;return SYMBOLS[currency]+v.toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec});}
function applyCurrency(){document.querySelectorAll('[data-currency]').forEach(s=>s.value=currency);document.querySelectorAll('[data-currency-label]').forEach(e=>e.textContent=currency);
document.querySelectorAll('[data-price-sgd]').forEach(e=>{if(e.classList.contains('price'))e.textContent=fmt(parseFloat(e.dataset.priceSgd));});renderCart();}
document.querySelectorAll('[data-currency]').forEach(s=>s.addEventListener('change',()=>{currency=s.value;localStorage.setItem('north-currency',currency);applyCurrency();}));
function getCart(){try{return JSON.parse(localStorage.getItem('north-cart')||'[]')}catch{return[]}}
function setCart(c){localStorage.setItem('north-cart',JSON.stringify(c));updateCount();renderCart();}
function updateCount(){const n=getCart().reduce((a,i)=>a+i.qty,0);document.querySelectorAll('[data-cart-count]').forEach(e=>{e.textContent=n;e.hidden=n===0;});}
document.querySelectorAll('[data-add-to-cart]').forEach(b=>b.addEventListener('click',()=>{const c=getCart();const f=c.find(i=>i.name===b.dataset.name);if(f)f.qty++;else c.push({name:b.dataset.name,price:parseFloat(b.dataset.priceSgd),qty:1});setCart(c);b.textContent='Added to Cart';setTimeout(()=>b.textContent='Add to Cart',1400);}));
function renderCart(){const box=document.getElementById('cart-items');if(!box)return;const c=getCart();
if(!c.length){box.innerHTML='<p class="muted">Your cart is empty.</p>';}
else box.innerHTML=c.map((i,idx)=>`<div class="cart-row"><div><strong>${i.name}</strong><div class="muted">Qty ${i.qty}</div><button class="remove" data-remove="${idx}">Remove</button></div><div>${fmt(i.price*i.qty)}</div></div>`).join('');
box.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{const c=getCart();c.splice(+b.dataset.remove,1);setCart(c);}));
const total=c.reduce((a,i)=>a+i.price*i.qty,0);const el=document.getElementById('cart-subtotal');if(el)el.textContent=fmt(total);}
const search=document.getElementById('search-input');
if(search){const run=()=>{const q=search.value.trim().toLowerCase();let n=0;document.querySelectorAll('[data-search-item]').forEach(card=>{const show=!q||card.dataset.searchItem.includes(q);card.style.display=show?'':'none';if(show)n++;});
document.getElementById('search-status').textContent=q?`${n} result${n===1?'':'s'} for “${search.value.trim()}”`:'';};search.addEventListener('input',run);}
document.querySelectorAll('[data-tab]').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===t));
document.querySelectorAll('[data-account-form]').forEach(f=>f.hidden=f.dataset.accountForm!==t.dataset.tab);}));
const note=document.querySelector('[data-account-note]');
document.querySelectorAll('[data-account-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(note)note.textContent='Preview only: accounts open at launch in 2027. Nothing was sent or stored.';f.reset();}));
const google=document.querySelector('[data-google]');if(google)google.addEventListener('click',()=>{if(note)note.textContent='Google sign-in will be connected securely at launch in 2027. It is not active on this preview.';});
const cookieBtn=document.querySelector('[data-cookie-save]');
if(cookieBtn)cookieBtn.addEventListener('click',()=>{localStorage.setItem('north-cookies',JSON.stringify({analytics:document.querySelector('[data-cookie-analytics]').checked,marketing:document.querySelector('[data-cookie-marketing]').checked}));
document.querySelector('[data-cookie-note]').textContent='Preferences saved in this browser.';});
updateCount();applyCurrency();
