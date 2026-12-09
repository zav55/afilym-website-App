import json, math
from PIL import Image, ImageDraw, ImageFont
R='/home/user/efilym-research/top50'
sites=json.load(open(R+'/page/sites.json'))
B=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',30)
S=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Regular.otf',22)
BIG=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',120)
TW,TH,CAP,PAD=460,288,84,20
for cat in 'ABCDEF':
    g=[s for s in sites if s['cat']==cat]; cols=5; rows=math.ceil(len(g)/cols)
    W=cols*TW+(cols+1)*PAD; H=rows*(TH+CAP)+(rows+1)*PAD
    im=Image.new('RGB',(W,H),'white'); d=ImageDraw.Draw(im)
    for i,s in enumerate(g):
        x=PAD+(i%cols)*(TW+PAD); y=PAD+(i//cols)*(TH+CAP+PAD)
        if s['shot']:
            t=Image.open(R+'/page/'+s['shot']).convert('RGB').resize((TW,TH),Image.LANCZOS); im.paste(t,(x,y))
        else:
            d.rectangle([x,y,x+TW,y+TH],fill='#fff1e6'); d.text((x+TW/2,y+TH/2-20),s['name'][0],font=BIG,fill='#ff6a00',anchor='mm')
            d.text((x+TW/2,y+TH-40),'Blocks automated visits',font=S,fill='#7a5a44',anchor='mm')
        d.rectangle([x,y,x+TW,y+TH],outline='#dddddd',width=2)
        d.text((x+4,y+TH+6),f"{i+1}. {s['name']}",font=B,fill='#111111')
        host=s['url'].split('//')[1].split('/')[0].replace('www.','')
        d.text((x+4,y+TH+46),host,font=S,fill="#d45500")
    im.save(f"{R}/board/sheet-{cat}.webp",'WEBP',quality=78); print(cat,im.size)
