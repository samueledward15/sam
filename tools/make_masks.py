# Per-object masks: run rembg on each object's crop of the 1600px scene.
import numpy as np, json
from PIL import Image
from rembg import remove, new_session
K = 1600/2576
BOXES = {"teaching":(585,300,1060,665),"content":(720,780,870,1185),"engineering":(225,1080,875,1305),
 "history":(865,1035,1200,1295),"siraj":(1375,835,1625,1285),"apps":(1625,865,2190,1255),"finance":(2105,1050,2270,1290)}
im = Image.open('/mnt/user-data/outputs/desk-scene-1600.png').convert('RGB')
W,H = im.size
s = new_session('isnet-general-use')
for k,b in BOXES.items():
    x1,y1,x2,y2 = [round(v*K) for v in b]
    pad = 6; x1,y1,x2,y2 = max(0,x1-pad),max(0,y1-pad),min(W,x2+pad),min(H,y2+pad)
    crop = im.crop((x1,y1,x2,y2))
    m = remove(crop, session=s, only_mask=True)
    full = Image.new('L',(W,H),0); full.paste(m,(x1,y1))
    full.save(f'/tmp/masks/{k}.png')
print('done')
