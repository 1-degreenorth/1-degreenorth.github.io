import os,re,glob
CSS="html{scroll-padding-top:0!important}body{padding-top:0!important}.announce,.north-marquee{position:static!important;top:auto!important;margin:0!important}.site-header{position:relative!important;top:0!important;margin-top:0!important}"
files=[f for f in glob.glob('**/*.html',recursive=True)+glob.glob('**/*.css',recursive=True)+glob.glob('**/*.js',recursive=True) if not f.startswith('.github/')]
changed=0
for f in files:
    s=open(f,encoding='utf-8',errors='ignore').read(); o=s
    s=re.sub(r'html\.ios-overlay-toolbar[^{]*\{[^}]*\}','',s)
    s=re.sub(r"if\(overlay\)document\.documentElement\.classList\.add\('ios-overlay-toolbar'\);",'',s)
    s=re.sub(r"document\.documentElement\.classList\.add\('ios-overlay-toolbar'\);?",'',s)
    s=s.replace('iosfix5b','iosfix6').replace('iosfix5','iosfix6')
    if f.endswith('.html'):
        s=re.sub(r'((?:styles\.css|app\.js|i18n\.js))(\?v=[^"\'\s<>]*)?',r'\1?v=iosfix6',s)
        s=re.sub(r'<style id="iosfix6">.*?</style>','',s,flags=re.S)
        if '</head>' in s:
            s=s.replace('</head>','<style id="iosfix6">'+CSS+'</style></head>',1)
    if f=='styles.css':
        s=re.sub(r'/\* iosfix6 contiguous \*/[^\n]*\n?','',s)
        s=s.rstrip()+'\n/* iosfix6 contiguous */'+CSS+'\n'
    if s!=o:
        open(f,'w',encoding='utf-8').write(s); changed+=1; print('changed',f)
print('files changed',changed,'of',len(files))
bad=[]
for f in files:
    s=open(f,encoding='utf-8',errors='ignore').read()
    for pat in ['ios-overlay-toolbar','top:88px','padding-top:88px','scroll-padding-top:88px','iosfix5']:
        if pat in s: bad.append((f,pat))
    if f.endswith('.html') and 'id="iosfix6"' not in s: bad.append((f,'missing iosfix6 style'))
print('bad',bad)
assert not bad
app=open('app.js',encoding='utf-8').read()
assert "scrollRestoration='manual'" in app and 'iosfix6' in app
idx=open('index.html',encoding='utf-8').read()
assert "scrollRestoration='manual'" in idx
print('refresh logic kept: manual restoration + scroll-to-top present')
for p in ['fix_iosfix6.py','.github/workflows/iosfix6.yml']:
    if os.path.exists(p): os.remove(p); print('removed',p)
