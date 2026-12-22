#!/usr/bin/env python3
"""Copia la app web adentro de la APK y agrega el puente con el teléfono. Escribe la versión."""
import re, shutil, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
M = R / "android/app/src/main"
W = M / "assets/www"
shutil.rmtree(W, ignore_errors=True)
W.mkdir(parents=True)
for f in ("app.js", "juegos.js", "juegos-3d.js", "juegos.css", "manifest.webmanifest"):
    shutil.copy(R / f, W / f)
shutil.copytree(R / "icons", W / "icons")
shutil.copytree(R / "vendor", W / "vendor")  # Three.js local: el 3D anda sin internet
assert (W / "vendor/three.module.js").stat().st_size > 500_000, "falta Three.js en vendor/"
shutil.copy(M / "puente/android.js", W / "android.js")
h = (R / "index.html").read_text(encoding="utf-8")
tag = '<script src="app.js?v='
assert h.count(tag) == 1, "no encontré dónde se carga app.js en index.html"
(W / "index.html").write_text(h.replace(tag, '<script src="android.js"></script>\n' + tag), encoding="utf-8")
v = re.search(r'const APPV="([\d.]+)"', (R / "app.js").read_text(encoding="utf-8")).group(1)
assert f'{tag}{v}"' in h, "la versión de index.html y la de app.js no coinciden"
print(v)
