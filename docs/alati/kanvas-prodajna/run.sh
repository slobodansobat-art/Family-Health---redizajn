set -e
(curl -s -o /dev/null localhost:8771 || (cd prev && nohup python3 -m http.server 8771 >/dev/null 2>&1 &)); sleep 1
python3 gen.py cuvanje-maticnih-celija.json out ${1:-}
python3 shim.py out/CuvanjeMaticnih.dc.html prev/d.html
python3 shim.py out/MobileCuvanjeMaticnih.dc.html prev/m.html mob
python3 shim.py out/HvalaCuvanje.dc.html prev/hd.html
python3 shim.py out/MobileHvalaCuvanje.dc.html prev/hm.html mob
python3 shim.py out/PredlogNovaGodina.dc.html prev/ng.html
python3 shim.py out/MobilePredlogNovaGodina.dc.html prev/ngm.html mob
python3 shim.py out/PredlogUskrs.dc.html prev/us.html
python3 shim.py out/MobilePredlogUskrs.dc.html prev/usm.html mob
node mer.js '[["d.html",1440,0],["m.html",390,1],["hd.html",1440,0],["hm.html",390,1],["ng.html",1440,0],["ngm.html",390,1],["us.html",1440,0],["usm.html",390,1]]' . > mer.json
cat mer.json
