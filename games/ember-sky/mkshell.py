#!/usr/bin/env python3
# fills the fonts and the library's lines into src/shell_top.src.html and writes src/shell_top.html
# python3 mkshell.py split   for the game library (shared scripts in the head)
# python3 mkshell.py one     for a single self-contained file (none of them)
import re,os,sys,datetime
try:
    from zoneinfo import ZoneInfo
    now=datetime.datetime.now(ZoneInfo('America/New_York'))
except Exception:
    now=datetime.datetime.utcnow()-datetime.timedelta(hours=5)
d=os.path.dirname(os.path.abspath(__file__));s=open(d+'/src/shell_top.src.html',encoding='utf-8').read()
s=re.sub(r'@@(\w+)@@',lambda m:open(d+'/fonts/'+m.group(1)+'.b64').read().strip(),s)
split=len(sys.argv)>1 and sys.argv[1]=='split'
kit='<script src="../shared/gamekit.js" data-game="ember-sky"></script>' if split else '<script>window.ONEFILE=1</script>'
lib=open(d+'/src/library_head.html',encoding='utf-8').read().strip().replace('@STAMP@',now.strftime('%Y-%m-%d %H:%M ET')) if split else ''
tl='''<script src="../shared/truelight.js" data-look='{"start":0,"detail":0.2,"scale":0.2,"bump":0.5,"gloss":0.6,"ao":0.9,"radius":1.4,"reach":160,"bounce":0.4,"bloom":0.08,"clarity":0.22,"film":0.15,"calm":0.08,"sharp":0.2,"vig":0,"grain":0,"warm":0}'></script>''' if split else ''
for a,b in (('<!--@kit-->',kit),('<!--@library-->',lib),('<!--@truelight-->',tl)):
    assert s.count(a)==1,a
    s=s.replace(a,b)
open(d+'/src/shell_top.html','w',encoding='utf-8').write(s);print(len(s))
