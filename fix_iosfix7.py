import os,re,glob
CSS="html{scroll-padding-top:0!important}body{padding-top:0!important}html.gsa-ios{background:#fff!important}html.gsa-ios body{padding-top:72px!important;background:linear-gradient(#fff 0 72px,var(--bg,#faf9f7) 72px)!important}.announce,.north-marquee{position:static!important;top:auto!important;margin:0!important}.site-header{position:relative!important;top:auto!important;margin-top:0!important}"
DETECT=r"var gsa=/\bGSA\//.test(ua);if(gsa)document.documentElement.classList.add('gsa-ios');"
files=[f for f in glob.glob('**/*.html',recursive=True)+glob.glob('**/*.css',recursive=True)+glob.glob('**/*.js',recursive=True) if not f.startswith('.github/')]
changed=0
for f in files:
 s=open(f,encoding='utf-8',errors='ignore').read(); o=s
 s=re.sub(r'<style id="iosfix[67]">.*?</style>','',s,flags=re.S)
 s=re.sub(r'/\* iosfix[67] (?:contiguous|gsa) \*/[^\n]*\n?','',s)
 s=re.sub(r'var overlay=ios&&.*?;var nav=',DETECT+'var nav=',s)
 s=s.replace('iosfix6','iosfix7')
 if f.endswith('.html'):
  s=re.sub(r'((?:styles\.css|app\.js|i18n\.js))(\?v=[^"\'\s<>]*)?',r'\1?v=iosfix7',s)
  extra='' if 'gsa-ios' in s else "<script>/*iosfix7-gsa*/if(/\\bGSA\\//.test(navigator.userAgent))document.documentElement.classList.add('gsa-ios');</script>"
  if '</head>' in s:
   s=s.replace('</head>',extra+'<style id="iosfix7">'+CSS+'</style></head>',1)
 if f=='styles.css':
  s=s.rstrip()+'\n/* iosfix7 gsa */'+CSS+'\n'
 if s!=o:
  open(f,'w',encoding='utf-8').write(s); changed+=1; print('changed',f)
print('files changed',changed,'of',len(files))
bad=[]
for f in files:
 s=open(f,encoding='utf-8',errors='ignore').read()
 if 'iosfix6' in s: bad.append((f,'iosfix6 left'))
 if f.endswith('.html') and ('id="iosfix7"' not in s or 'gsa-ios' not in s or 'padding-top:72px' not in s): bad.append((f,'missing iosfix7 gsa style/detect'))
print('bad',bad)
assert not bad
for f in ['index.html','app.js']:
 s=open(f,encoding='utf-8').read()
 assert 'gsa-ios' in s and 'GSA' in s, f
 for pat in ['CriOS','FxiOS','EdgiOS','OPiOS','FBAN','Instagram','var overlay']:
  assert pat not in s,(f,pat)
 assert "scrollRestoration='manual'" in s and 'scrollTo({top:0' in s, f
 print(f,'GSA-only detect + refresh-to-top kept')
css=open('styles.css',encoding='utf-8').read()
assert 'html.gsa-ios body{padding-top:72px' in css and '.site-header{position:relative!important;top:auto!important' in css
print('styles.css GSA padding + relative header, no sticky offset')
for p in ['fix_iosfix7.py','.github/workflows/iosfix7.yml']:
 if os.path.exists(p): os.remove(p); print('removed',p)
