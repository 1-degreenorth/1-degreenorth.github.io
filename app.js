
// Indicative reference rates checked 21 Dec 2026 (MAS noon for USD/EUR/GBP/CNY/JPY/MYR).
const RATES={SGD:1,USD:0.7679,EUR:0.7189,GBP:0.6007,JPY:124.21,CNY:5.1493,HKD:5.99,AUD:1.1877,MYR:3.217,THB:24.8,VND:20200,IDR:12800,PHP:49.3,BND:1,KHR:4050,LAK:21500,MMK:2100,TWD:24.6,KRW:1120,INR:68.5,LKR:232,BDT:94,NPR:110,AED:2.82,QAR:2.80,SAR:2.88};
const SYMBOLS={SGD:'S$',USD:'US$',EUR:'€',GBP:'£',JPY:'¥',CNY:'¥',HKD:'HK$',AUD:'A$',MYR:'RM',THB:'฿',VND:'₫',IDR:'Rp',PHP:'₱',BND:'B$',KHR:'៛',LAK:'₭',MMK:'K',TWD:'NT$',KRW:'₩',INR:'₹',LKR:'Rs',BDT:'৳',NPR:'Rs',AED:'د.إ',QAR:'ر.ق',SAR:'ر.س'};
let currency=localStorage.getItem('north-currency')||'SGD';
function fmt(sgd){const v=sgd*(RATES[currency]||1);const dec=['JPY','CNY','THB','VND','IDR','KHR','LAK','MMK','TWD','KRW','INR','LKR','BDT','NPR'].includes(currency)?0:2;return SYMBOLS[currency]+v.toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec});}
function applyCurrency(){document.querySelectorAll('[data-currency]').forEach(s=>s.value=currency);document.querySelectorAll('[data-currency]').forEach(s=>{if(![...s.options].some(o=>o.value===currency)){const o=document.createElement('option');o.value=currency;o.textContent=currency;s.appendChild(o);}s.value=currency;});document.querySelectorAll('[data-currency-label]').forEach(e=>e.textContent=(SYMBOLS[currency]||'')+' '+currency);
document.querySelectorAll('[data-price-sgd]').forEach(e=>{if(e.classList.contains('price'))e.textContent=fmt(parseFloat(e.dataset.priceSgd));});renderCart();}
document.querySelectorAll('[data-currency]').forEach(s=>s.addEventListener('change',()=>{currency=s.value;localStorage.setItem('north-currency',currency);localStorage.setItem('north-currency-manual','1');applyCurrency();}));
function getCart(){try{return JSON.parse(localStorage.getItem('north-cart')||'[]')}catch{return[]}}
function setCart(c){localStorage.setItem('north-cart',JSON.stringify(c));updateCount();renderCart();}
function updateCount(){const n=getCart().reduce((a,i)=>a+i.qty,0);document.querySelectorAll('[data-cart-count]').forEach(e=>{e.textContent=n;e.hidden=n===0;});}
document.querySelectorAll('[data-add-to-cart]').forEach(b=>b.addEventListener('click',()=>{const c=getCart();const f=c.find(i=>i.name===b.dataset.name);if(f)f.qty++;else c.push({name:b.dataset.name,price:parseFloat(b.dataset.priceSgd),qty:1});setCart(c);b.textContent=tr('Added to Cart');setTimeout(()=>b.textContent=tr('Add to Cart'),1400);}));
function renderCart(){const box=document.getElementById('cart-items');if(!box)return;const c=getCart();
if(!c.length){box.innerHTML='<p class="cart-note">'+tr('Your cart is empty.')+'</p>';}
else box.innerHTML=c.map((i,idx)=>{const m=String(i.name||'').match(/^(.*?)(?: - (black|bone))?(?: - (S|M|L|XL|XXL))?$/i);const colour=i.colour||i.color||(m&&m[2])||'';const size=i.size||(m&&m[3])||'';const name=(colour||size)&&m?m[1]:i.name;const image=i.image||(/wordmark/i.test(i.name||'')?(String(colour).toLowerCase()==='bone'?'wordmark-bone-2.webp':'signature-wordmark-black-white-v2.webp'):'');const meta=[colour?tr('Colour')+': '+colour:'',size?tr('Size')+': '+size:''].filter(Boolean).join(' · ');return '<div class="cart-row">'+(image?'<img class="cart-thumb" src="'+image+'" alt="'+name+(colour?' — '+colour:'')+'" width="64" height="80">':'<div class="cart-thumb" aria-hidden="true"></div>')+'<div class="cart-info"><div class="cart-name">'+name+'</div>'+(meta?'<div class="cart-meta">'+meta+'</div>':'')+'<div class="cart-price">'+fmt(i.price*i.qty)+'</div></div><div class="cart-side"><button class="remove" type="button" data-remove="'+idx+'" aria-label="'+tr('Remove')+' '+name+'" title="'+tr('Remove')+'">×</button><input class="cart-qty" type="number" min="1" max="99" step="1" value="'+i.qty+'" data-qty="'+idx+'" aria-label="'+tr('Qty')+'"></div></div>'}).join('');
box.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{const c=getCart();c.splice(+b.dataset.remove,1);setCart(c);}));box.querySelectorAll('[data-qty]').forEach(q=>q.addEventListener('change',()=>{const c=getCart();const v=Math.max(1,Math.min(99,parseInt(q.value,10)||1));if(c[+q.dataset.qty]){c[+q.dataset.qty].qty=v;setCart(c);}}));
const total=c.reduce((a,i)=>a+i.price*i.qty,0);const el=document.getElementById('cart-subtotal');if(el)el.textContent=fmt(total);const tot=document.getElementById('cart-total');if(tot)tot.textContent=fmt(total);}
const search=document.getElementById('search-input');
if(search){const run=()=>{const q=search.value.trim().toLowerCase();let n=0;document.querySelectorAll('[data-search-item]').forEach(card=>{const show=!q||card.dataset.searchItem.includes(q);card.style.display=show?'':'none';if(show)n++;});
document.getElementById('search-status').textContent=q?`${n} result${n===1?'':'s'} for “${search.value.trim()}”`:'';};search.addEventListener('input',run);}
document.querySelectorAll('[data-tab]').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===t));
document.querySelectorAll('[data-account-form]').forEach(f=>f.hidden=f.dataset.accountForm!==t.dataset.tab);}));
const note=document.querySelector('[data-account-note]');
document.querySelectorAll('[data-account-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(note)note.textContent=tr('Preview only: accounts open at launch in 2027. Nothing was sent or stored.');f.reset();}));
const google=document.querySelector('[data-google]');if(google)google.addEventListener('click',()=>{if(note)note.textContent=tr('Google sign-in will be connected securely at launch in 2027. It is not active on this preview.');});
const cookieBtn=document.querySelector('[data-cookie-save]');
if(cookieBtn)cookieBtn.addEventListener('click',()=>{localStorage.setItem('north-cookies',JSON.stringify({analytics:document.querySelector('[data-cookie-analytics]').checked,marketing:document.querySelector('[data-cookie-marketing]').checked}));
document.querySelector('[data-cookie-note]').textContent=tr('Preferences saved in this browser.');});
const LOCALES={SG:{flag:'🇸🇬',country:'Singapore',lang:'English',currency:'SGD',langCode:'en',dial:'+65'},MY:{flag:'🇲🇾',country:'Malaysia',lang:'Bahasa Melayu',currency:'MYR',langCode:'ms',dial:'+60'},TH:{flag:'🇹🇭',country:'Thailand',lang:'ไทย',currency:'THB',langCode:'th',dial:'+66'},VN:{flag:'🇻🇳',country:'Vietnam',lang:'Tiếng Việt',currency:'VND',langCode:'vi',dial:'+84'},ID:{flag:'🇮🇩',country:'Indonesia',lang:'Bahasa Indonesia',currency:'IDR',langCode:'id',dial:'+62'},PH:{flag:'🇵🇭',country:'Philippines',lang:'Filipino',currency:'PHP',langCode:'tl',dial:'+63'},BN:{flag:'🇧🇳',country:'Brunei',lang:'Bahasa Melayu',currency:'BND',langCode:'ms',dial:'+673'},KH:{flag:'🇰🇭',country:'Cambodia',lang:'ខ្មែរ',currency:'KHR',langCode:'km',dial:'+855'},LA:{flag:'🇱🇦',country:'Laos',lang:'ລາວ',currency:'LAK',langCode:'lo',dial:'+856'},MM:{flag:'🇲🇲',country:'Myanmar',lang:'မြန်မာ',currency:'MMK',langCode:'my',dial:'+95'},HK:{flag:'🇭🇰',country:'Hong Kong',lang:'繁體中文',currency:'HKD',langCode:'zh-Hant',dial:'+852'},TW:{flag:'🇹🇼',country:'Taiwan',lang:'繁體中文',currency:'TWD',langCode:'zh-Hant',dial:'+886'},CN:{flag:'🇨🇳',country:'China',lang:'简体中文',currency:'CNY',langCode:'zh-Hans',dial:'+86'},JP:{flag:'🇯🇵',country:'Japan',lang:'日本語',currency:'JPY',langCode:'ja',dial:'+81'},KR:{flag:'🇰🇷',country:'South Korea',lang:'한국어',currency:'KRW',langCode:'ko',dial:'+82'},IN:{flag:'🇮🇳',country:'India',lang:'हिन्दी',currency:'INR',langCode:'hi',dial:'+91'},AE:{flag:'🇦🇪',country:'United Arab Emirates',lang:'العربية',currency:'AED',langCode:'ar',dial:'+971'},QA:{flag:'🇶🇦',country:'Qatar',lang:'العربية',currency:'QAR',langCode:'ar',dial:'+974'},SA:{flag:'🇸🇦',country:'Saudi Arabia',lang:'العربية',currency:'SAR',langCode:'ar',dial:'+966'}};

let textNodes=null;let currentLang='en';let originalTitle=document.title;let placeholders=null;
function tr(s){const d=(window.NORTH_I18N||{})[currentLang]||{};return d[s]||s;}
function translatePage(lang){const dict=(window.NORTH_I18N||{})[lang]||{};
if(!textNodes){textNodes=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement&&!['SCRIPT','STYLE','SELECT','OPTION'].includes(n.parentElement.tagName))textNodes.push([n,n.nodeValue]);}}
textNodes.forEach(([node,original])=>{const key=original.trim();node.nodeValue=dict[key]?original.replace(key,dict[key]):original;});
currentLang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
if(!placeholders){placeholders=[...document.querySelectorAll('[placeholder]')].map(e=>[e,e.placeholder]);}
placeholders.forEach(([e,original])=>{e.placeholder=dict[original]||original;});
const titleKey=originalTitle.replace(' · 1° NORTH','');document.title=(dict[titleKey]||titleKey)+' · 1° NORTH';renderCart();}
function applyLocale(code,keepCurrency){const loc=LOCALES[code]||LOCALES.SG;localStorage.setItem('north-locale',code);
document.querySelectorAll('[data-locale]').forEach(s=>s.value=code);
document.querySelectorAll('[data-locale-flag]').forEach(e=>e.textContent=loc.flag);
document.querySelectorAll('[data-language]').forEach(s=>{s.innerHTML='';const local=document.createElement('option');local.value=loc.langCode;local.textContent=loc.lang;s.appendChild(local);
if(loc.langCode!=='en'){const en=document.createElement('option');en.value='en';en.textContent='English';s.appendChild(en);}const manualLang=localStorage.getItem('north-language');s.value=(manualLang&&[...s.options].some(o=>o.value===manualLang))?manualLang:loc.langCode;});
if(!keepCurrency){currency=loc.currency;localStorage.setItem('north-currency',currency);localStorage.removeItem('north-currency-manual');}else{currency=localStorage.getItem('north-currency')||loc.currency;}applyCurrency();const manualLang=localStorage.getItem('north-language');translatePage((manualLang&&(manualLang==='en'||manualLang===loc.langCode))?manualLang:loc.langCode);}
document.querySelectorAll('[data-locale]').forEach(s=>s.addEventListener('change',()=>applyLocale(s.value)));
document.querySelectorAll('[data-language]').forEach(s=>s.addEventListener('change',()=>{localStorage.setItem('north-language',s.value);document.querySelectorAll('[data-language]').forEach(x=>x.value=s.value);translatePage(s.value);}));
document.querySelectorAll('[data-show-password]').forEach(b=>b.addEventListener('click',()=>{const input=document.getElementById(b.dataset.showPassword);if(!input)return;input.type=input.type==='password'?'text':'password';b.textContent=input.type==='password'?tr('Show'):tr('Hide');}));
updateCount();
const storedLocale=localStorage.getItem('north-locale')||'SG';
applyLocale(storedLocale,localStorage.getItem('north-currency-manual')==='1');
(function detectCountry(){
  const tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
  const tzMap={'Asia/Singapore':'SG','Asia/Kuala_Lumpur':'MY','Asia/Bangkok':'TH','Asia/Ho_Chi_Minh':'VN','Asia/Jakarta':'ID','Asia/Makassar':'ID','Asia/Jayapura':'ID','Asia/Manila':'PH','Asia/Brunei':'BN','Asia/Phnom_Penh':'KH','Asia/Vientiane':'LA','Asia/Yangon':'MM','Asia/Hong_Kong':'HK','Asia/Taipei':'TW','Asia/Shanghai':'CN','Asia/Tokyo':'JP','Asia/Seoul':'KR','Asia/Kolkata':'IN','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Riyadh':'SA'};
  function useDetected(code){
    if(!code||!LOCALES[code])return;
    const lastDetected=localStorage.getItem('north-detected-country');
    localStorage.setItem('north-detected-country',code);
    // New country (or first visit): default to that country's language + currency.
    // Same country as last visit: respect any manual choice the visitor made.
    if(lastDetected!==code)applyLocale(code);
  }
  // IP country is the primary signal; device timezone is the fallback if lookup fails.
  fetch('https://ipwho.is/',{cache:'no-store'}).then(r=>r.json()).then(d=>useDetected(d&&d.country_code)).catch(()=>useDetected(tzMap[tz]));
  setTimeout(()=>{if(!localStorage.getItem('north-detected-country'))useDetected(tzMap[tz]);},3500);
})();
