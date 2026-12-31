import glob, os
EXTRA_JS = r'''setTimeout(top,50);setTimeout(top,400);setTimeout(top,1200);document.addEventListener('DOMContentLoaded',function(){var mq=document.querySelector('.north-marquee');if(!mq)return;function upd(){document.documentElement.classList.toggle('marquee-paused',document.hidden||mq.getBoundingClientRect().bottom<0)}if('IntersectionObserver' in window)new IntersectionObserver(function(es){document.documentElement.classList.toggle('marquee-paused',document.hidden||!es[0].isIntersecting)}).observe(mq);document.addEventListener('visibilitychange',upd);upd()});'''
EXTRA_CSS = r'''.north-marquee{overflow:hidden;pointer-events:none}.north-marquee-track{will-change:auto}html.marquee-paused .north-marquee-track{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.north-marquee-track{animation:none!important}}'''
for f in sorted(glob.glob('*.html')) + ['styles.css', 'app.js']:
    s = open(f, encoding='utf-8').read()
    s = s.replace('window.scrollTo(0,0)', "window.scrollTo({top:0,left:0,behavior:'instant'})")
    if 'marquee-paused' not in s and 'setTimeout(enforce,2000);' in s:
        s = s.replace('setTimeout(enforce,2000);', 'setTimeout(enforce,2000);' + EXTRA_JS)
    if '/* iosfix5 spacer */' in s and 'north-marquee{overflow:hidden' not in s:
        s = s.replace('/* iosfix5 spacer */', '/* iosfix5 spacer */' + EXTRA_CSS, 1)
    open(f, 'w', encoding='utf-8').write(s)
    print('updated', f)
os.remove(__file__)
wf = '.github/workflows/iosfix5b.yml'
if os.path.exists(wf):
    os.remove(wf)
print('done')
