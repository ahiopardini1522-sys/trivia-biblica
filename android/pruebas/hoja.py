"""Junta las capturas en una hoja y la escribe en el registro (base64), para poder revisarla sin bajar archivos."""
import base64, glob, io
from PIL import Image
f = sorted(glob.glob("capturas/*.png"))
W, C = 250, 7
ims = [Image.open(x).convert("RGB") for x in f]
ims = [i.resize((W, i.height * W // i.width)) for i in ims]
if ims:
    h = max(i.height for i in ims)
    o = Image.new("RGB", (W * C, h * -(-len(ims) // C)))
    for k, i in enumerate(ims):
        o.paste(i, (W * (k % C), h * (k // C)))
    b = io.BytesIO(); o.save(b, "JPEG", quality=70)
    t = base64.b64encode(b.getvalue()).decode()
    print(", ".join(x[9:-4] for x in f))
    for k in range(0, len(t), 4000):
        print("HOJA:" + t[k:k + 4000])
