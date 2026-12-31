import re, glob, os
JS = r'''(function(){try{if('scrollRestoration' in history)history.scrollRestoration='manual';var ua=navigator.userAgent||'';var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);var overlay=ios&&(/GSA[/]|CriOS[/]|FxiOS[/]|EdgiOS[/]|OPiOS[/]|FBAN|FBAV|Instagram|Line[/]/.test(ua)||(/AppleWebKit/.test(ua)&&!/Safari[/]/.test(ua)));if(overlay)document.documentElement.classList.add('ios-overlay-toolbar');var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};var home=/^[/](index[.]html)?$/.test(location.pathname);var forceTop=!location.hash&&(nav.type==='reload'||home);var top=function(){if(forceTop)window.scrollTo(0,0)};var curMap={en:'USD',ms:'MYR',th:'THB',vi:'VND',id:'IDR',tl:'PHP',ja:'JPY',ko:'KRW'};var isCheckout=/checkout/.test(location.pathname);function wantCur(){return curMap[localStorage.getItem('north-language')]}if(!isCheckout&&wantCur()){localStorage.setItem('north-currency',wantCur());localStorage.setItem('north-browsing-currency',wantCur())}function enforce(){if(isCheckout)return;var want=wantCur();if(!want)return;localStorage.setItem('north-currency',want);localStorage.setItem('north-browsing-currency',want);document.querySelectorAll('select[data-currency]').forEach(function(s){if(s.value!==want)s.value=want;s.dispatchEvent(new Event('change',{bubbles:true}))})}document.addEventListener('change',function(e){if(e.target&&e.target.matches&&e.target.matches('[data-language]')){localStorage.setItem('north-language',e.target.value);setTimeout(enforce,0);setTimeout(enforce,300)}},true);top();requestAnimationFrame(top);document.addEventListener('DOMContentLoaded',function(){top();enforce()});window.addEventListener('load',function(){top();enforce()});window.addEventListener('pageshow',function(e){if(e.persisted||nav.type==='reload')top();enforce()});setTimeout(enforce,800);setTimeout(enforce,2000);}catch(e){}})();'''
CSS = r'''html.ios-overlay-toolbar{scroll-padding-top:88px}html.ios-overlay-toolbar body{padding-top:88px!important}html.ios-overlay-toolbar .topbar,html.ios-overlay-toolbar .site-header{top:88px!important}html,body{overflow-x:hidden;max-width:100%}img,video{max-width:100%}select{max-width:100%}@media(max-width:640px){header select,footer select,.site-header select{max-width:44vw;min-width:0}.topbar,.site-header{max-width:100vw}}'''
for f in sorted(glob.glob('*.html')) + ['styles.css', 'app.js']:
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'iosfix[0-9]', 'iosfix5', s)
    if f.endswith('.html') and 'iosfix5-early' not in s:
        s = s.replace('<head><script>try{', '<head><script>/* iosfix5-early */' + JS + '</script><script>try{', 1)
    if "700&display=swap');" in s and 'iosfix5 spacer' not in s:
        s = s.replace("700&display=swap');", "700&display=swap');/* iosfix5 spacer */" + CSS, 1)
    if f == 'app.js' and not s.startswith('/* iosfix5 */'):
        s = '/* iosfix5 */' + JS + '\n' + s
    open(f, 'w', encoding='utf-8').write(s)
    print('updated', f)
os.remove(__file__)
wf = '.github/workflows/iosfix5.yml'
if os.path.exists(wf):
    os.remove(wf)
print('done')
