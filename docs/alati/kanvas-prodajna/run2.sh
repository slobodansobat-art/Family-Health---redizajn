set -e
bash run.sh visine.json >/dev/null 2>&1 || true
python3 - <<'PY'
import json
m=json.load(open('mer.json'))
json.dump({'d':m['d.html_poz'],'m':m['m.html_poz']},open('pozicije.json','w'))
v={'CuvanjeMaticnih.dc.html':m['d.html'],'MobileCuvanjeMaticnih.dc.html':m['m.html'],'HvalaCuvanje.dc.html':m['hd.html'],'MobileHvalaCuvanje.dc.html':max(m['hm.html'],844),'PredlogNovaGodina.dc.html':m['ng.html'],'MobilePredlogNovaGodina.dc.html':m['ngm.html'],'PredlogUskrs.dc.html':m['us.html'],'MobilePredlogUskrs.dc.html':m['usm.html']}
json.dump(v,open('visine.json','w')); print(v, m['d.html_poz'], m['m.html_poz'])
PY
bash run.sh visine.json 2>/dev/null | tail -1
