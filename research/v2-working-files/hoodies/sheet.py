import json,os,io,urllib.request,sys
from PIL import Image, ImageDraw
c=json.load(open(sys.argv[1])); os.makedirs(sys.argv[2],exist_ok=True)
tiles=[]
for k,x in enumerate(c):
  u=x['src']+('&' if '?' in x['src'] else '?')+'width=300'
  try:
    b=urllib.request.urlopen(u,timeout=30).read(); im=Image.open(io.BytesIO(b)).convert('RGB'); im.thumbnail((240,320))
  except Exception as e: print('fail',k,e); im=Image.new('RGB',(240,320),'red')
  t=Image.new('RGB',(240,340),'white'); t.paste(im,(0,0)); ImageDraw.Draw(t).text((4,322),f"{k} {x['site']} {x['handle'][:22]}",fill='black'); tiles.append(t)
per=30
for s in range(0,len(tiles),per):
  sh=Image.new('RGB',(240*6,340*5),'white')
  for j,t in enumerate(tiles[s:s+per]): sh.paste(t,((j%6)*240,(j//6)*340))
  sh.save(f"{sys.argv[2]}/sheet{s//per}.jpg",quality=70)
