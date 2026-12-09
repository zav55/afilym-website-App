import json,sys,os,urllib.request,concurrent.futures as cf
from PIL import Image,ImageDraw
base='/tmp/claude-0/s/774926767513/scratchpad/research/tech/'
d={p['handle']:p for p in json.load(open(base+'products.json'))}
hs=sys.argv[1:]
def get(a):
    h,i,u=a; f=f'{base}thumbs/{h}_{i:02d}.jpg'
    if not os.path.exists(f):
        sep='&' if '?' in u else '?'
        try:
            data=urllib.request.urlopen(urllib.request.Request(u+sep+'width=260',headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read()
            open(f+'.raw','wb').write(data); Image.open(f+'.raw').convert('RGB').save(f); os.remove(f+'.raw')
        except Exception as e: print('ERR',u,e); return None
    return f
for h in hs:
    imgs=d[h]['images'][:40]
    with cf.ThreadPoolExecutor(12) as ex: fs=list(ex.map(get,[(h,i,im['src']) for i,im in enumerate(imgs)]))
    cols=8; rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(cols*260,rows*280),'white'); dr=ImageDraw.Draw(S)
    for k,f in enumerate(fs):
        if not f: continue
        im=Image.open(f); im.thumbnail((260,260)); x,y=(k%cols)*260,(k//cols)*280; S.paste(im,(x,y)); dr.text((x+4,y+262),str(k),fill='red')
    S.save(f'{base}sheets/{h}.jpg',quality=70); print(h,len(fs))
