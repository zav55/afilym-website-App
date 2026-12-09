import json,sys,io,urllib.request
from PIL import Image
c=json.load(open('cands.json'))
picks=json.load(open(sys.argv[1]))  # list of [idx_or_url, name, page]
out=json.load(open('refs.json')) if __import__('os').path.exists('refs.json') else []
for idx,name,page in picks:
  if isinstance(idx,int): x=c[idx]; src=x['src']; page=x['page']
  else: src=idx
  u=src+(('&' if '?' in src else '?')+'width=1600' if 'cdn.shopify' in src or '/cdn/shop/' in src else '')
  req=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
  b=urllib.request.urlopen(req,timeout=60).read()
  im=Image.open(io.BytesIO(b)).convert('RGB'); im.thumbnail((1600,1600))
  im.save(f'/home/user/efilym-research/v2/hoodies/refs/{name}.jpg',quality=88)
  out=[o for o in out if o['name']!=name]+[dict(name=name,url=u,page=page,size=im.size)]
  print(name,im.size)
json.dump(out,open('refs.json','w'),indent=1)
