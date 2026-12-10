import re,sys,os
src,dst=sys.argv[1],sys.argv[2]
t=open(src).read()
ff=''.join(l for l in open('/home/claude/familyhealth-sajt/src/assets/css/01-tokeni.css') if '@font-face' in l).replace('/assets/fonti/','fonti/')
t=t.replace('<script src="./support.js"></script>','')
t=re.sub(r'<script type="text/x-dc".*?</script>','',t,flags=re.S)
t=t.replace('<x-dc>','').replace('</x-dc>','').replace('<helmet>','').replace('</helmet>','')
t=t.replace('<style>','<style>'+ff,1)
t=t.replace('{{f0.rows}}','1fr').replace('{{f0.rot}}','45deg')
t=re.sub(r'\{\{f\d+\.rows\}\}','0fr',t); t=re.sub(r'\{\{f\d+\.rot\}\}','0deg',t); t=re.sub(r'\{\{[^}]*\}\}','',t)
if len(sys.argv)>3: t=re.sub(r'width: 390px; height: \d+px; position: relative; overflow: hidden;','width: 390px; position: relative;',t,1)
open(dst,'w').write(t)
