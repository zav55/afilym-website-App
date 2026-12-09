import json,urllib.request,io
from PIL import Image
base='/tmp/claude-0/s/774926767513/scratchpad/research/tech/'
OUT='/home/user/efilym-research/v2/tech/refs/'
d={p['handle']:p for p in json.load(open(base+'products.json'))}
sel=[('luna-smart-watch',0,'tech-studio-01','#F2F2F2'),('luna-smart-watch',21,'tech-studio-02','#F2F2F2'),('navigator-smartwatch',6,'tech-studio-03','#F2F2F2'),
('halo-pro',0,'tech-studio-04','#F2F2F2'),('nexus-pro-zbuds',17,'tech-studio-05','#F2F2F2'),('lumin-l-200-power-bank',0,'tech-studio-06','#F2F2F2'),
('nexus-pro-zbuds',0,'tech-dark-01','#0A0A0A'),('halo-pro',9,'tech-dark-02','#0A0A0A'),('core-x-power-bank',5,'tech-dark-03','#0A0A0A'),
('luna-smart-watch',1,'tech-detail-01','#0A0A0A'),('core-x-power-bank',3,'tech-detail-02','#0A0A0A'),('luna-smart-watch',14,'tech-detail-03','#0A0A0A'),
('halo-pro',1,'tech-model-01',None),('luna-smart-watch',5,'tech-model-02',None),('storm',3,'tech-model-03',None),
('storm',7,'tech-lifestyle-01',None),('storm',6,'tech-lifestyle-02',None),('storm',5,'tech-lifestyle-03',None),
('lumin-l-200-power-bank',7,'tech-lifestyle-04',None),('lumin-l-200-power-bank',2,'tech-lifestyle-05',None),('luna-smart-watch',6,'tech-lifestyle-06',None)]
rows=[]
for h,i,name,bg in sel:
    u=d[h]['images'][i]['src']; full=u+'&width=1600'
    im=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(full,headers={'User-Agent':'Mozilla/5.0'})).read()))
    alpha = im.mode in ('RGBA','LA','P') and im.convert('RGBA').getextrema()[3][0]<255
    im=im.convert('RGBA')
    c=Image.new('RGBA',im.size,bg or '#FFFFFF'); c.alpha_composite(im); out=c.convert('RGB')
    out.thumbnail((1600,1600)); out.save(OUT+name+'.jpg',quality=88)
    rows.append((name,h,i,alpha,out.size,full)); print(name,h,i,'alpha' if alpha else 'opaque',out.size)
json.dump(rows,open(base+'refs_meta.json','w'))
