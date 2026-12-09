import json, math, random
W,H=1000,1250
BG='#ede6de'
def shade(h,f):
    h=h.lstrip('#'); c=[int(h[i:i+2],16) for i in (0,2,4)]
    return '#%02x%02x%02x'%tuple(max(0,min(255,int(v*f))) for v in c)
def wrap(body, bg=BG, defs=''):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="14"/><feOffset dx="10" dy="22"/><feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="tx"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>
{defs}</defs><rect width="{W}" height="{H}" fill="{bg}"/>{body}</svg>'''
def fabric(path, c, extra=''):
    return f'<g filter="url(#sh)"><path d="{path}" fill="{c}"/><path d="{path}" fill="url(#lg)"/><path d="{path}" fill="#000" filter="url(#tx)"/>{extra}</g>'
def kurta(cx, top, w, l, c, collar='round', border=None, emb=None, sleeve=1.0):
    sh=w*.5; sl=w*.62*sleeve
    p=(f"M{cx-60},{top} Q{cx},{top+40} {cx+60},{top} L{cx+sh},{top+20} L{cx+sh+sl*.55},{top+sl*.9} L{cx+sh+sl*.3},{top+sl*1.0} "
       f"L{cx+sh*.92},{top+150} L{cx+sh*.98},{top+l} L{cx-sh*.98},{top+l} L{cx-sh*.92},{top+150} L{cx-sh-sl*.3},{top+sl*1.0} "
       f"L{cx-sh-sl*.55},{top+sl*.9} L{cx-sh},{top+20} Z")
    ex=''
    if collar=='band': ex+=f'<path d="M{cx-60},{top} Q{cx},{top+40} {cx+60},{top} L{cx+56},{top-22} Q{cx},{top+14} {cx-56},{top-22} Z" fill="{shade(c,.93)}"/><line x1="{cx}" y1="{top+30}" x2="{cx}" y2="{top+190}" stroke="{shade(c,.8)}" stroke-width="3"/>'+''.join(f'<circle cx="{cx+10}" cy="{top+60+i*40}" r="6" fill="{shade(c,.85)}"/>' for i in range(4))
    else: ex+=f'<line x1="{cx}" y1="{top+30}" x2="{cx}" y2="{top+120}" stroke="{shade(c,.78)}" stroke-width="3"/>'
    if border: ex+=f'<rect x="{cx-sh*.98}" y="{top+l-46}" width="{sh*1.96}" height="30" fill="{border}" opacity=".85"/>'+''.join(f'<circle cx="{cx-sh*.95+i*22}" cy="{top+l-31}" r="5" fill="{c}"/>' for i in range(int(sh*1.9/22)))
    if emb:
        random.seed(3)
        for a in range(0,180,12):
            r=a*math.pi/180; ex+=f'<circle cx="{cx+math.cos(r)*80}" cy="{top+10+math.sin(r)*70}" r="5" fill="{emb}"/>'
        for side in (-1,1):
            ex+=''.join(f'<circle cx="{cx+side*(sh+sl*.42)-side*i*3}" cy="{top+sl*.92-i*9}" r="4" fill="{emb}"/>' for i in range(6))
    return fabric(p,c,ex)
def trousers(cx, top, w, l, c, wide=False):
    b=w*(.62 if wide else .5)
    p=f"M{cx-w/2},{top} L{cx+w/2},{top} L{cx+b+ (40 if wide else 0)},{top+l} L{cx+18},{top+l} L{cx},{top+180} L{cx-18},{top+l} L{cx-b-(40 if wide else 0)},{top+l} Z"
    return fabric(p,c,f'<rect x="{cx-w/2}" y="{top}" width="{w}" height="34" fill="{shade(c,.9)}"/>')
def dupatta(c, flower):
    p="M180,160 Q500,120 820,200 L860,1060 Q520,1120 150,1040 Z"
    ex=''.join(f'<g transform="translate({x},{y})">'+''.join(f'<circle cx="{math.cos(k*1.2566)*10}" cy="{math.sin(k*1.2566)*10}" r="7" fill="{flower}"/>' for k in range(5))+f'<circle r="5" fill="{shade(flower,.8)}"/></g>'
            for x,y in [(300,300),(520,280),(700,360),(380,520),(620,560),(260,760),(500,780),(720,800),(400,960),(640,980)])
    ex+='<path d="M150,1040 Q520,1120 860,1060" fill="none" stroke="'+flower+'" stroke-width="8" stroke-dasharray="2 14" stroke-linecap="round"/>'
    return fabric(p,c,ex)
def waistcoat(c):
    p="M360,200 L440,170 Q500,330 500,330 Q500,330 560,170 L640,200 L700,260 L690,560 L720,960 L520,990 L500,960 L480,990 L280,960 L310,560 L300,260 Z"
    ex=''.join(f'<circle cx="515" cy="{380+i*110}" r="12" fill="{shade(c,.7)}"/>' for i in range(5))
    ex+=f'<rect x="580" y="640" width="90" height="10" rx="4" fill="{shade(c,.75)}"/><rect x="330" y="640" width="90" height="10" rx="4" fill="{shade(c,.75)}"/>'
    ex+=f'<path d="M440,170 Q480,150 500,160 Q520,150 560,170" fill="none" stroke="{shade(c,.8)}" stroke-width="16"/>'
    return fabric(p,c,ex)
def chappal(c):
    def one(cx,rot):
        return f'<g transform="rotate({rot} {cx} 620)" filter="url(#sh)"><ellipse cx="{cx}" cy="620" rx="130" ry="330" fill="{shade(c,.82)}"/><ellipse cx="{cx}" cy="620" rx="115" ry="315" fill="{c}"/><ellipse cx="{cx}" cy="620" rx="115" ry="315" fill="#000" filter="url(#tx)"/>' \
               f'<path d="M{cx-120},420 Q{cx},330 {cx+120},420 L{cx+110},520 Q{cx},450 {cx-110},520 Z" fill="{shade(c,.78)}"/><path d="M{cx-118},600 Q{cx},540 {cx+118},600 L{cx+112},660 Q{cx},610 {cx-112},660 Z" fill="{shade(c,.78)}"/>' \
               + ''.join(f'<circle cx="{cx+math.cos(a/10*6.283)*122}" cy="{620+math.sin(a/10*6.283)*322}" r="3" fill="#f3e6da"/>' for a in range(60)) + '</g>'
    return one(360,-8)+one(640,8)
def detail(c, accent, kind):
    random.seed(7); s=f'<rect width="{W}" height="{H}" fill="{c}"/><rect width="{W}" height="{H}" fill="#000" filter="url(#tx)"/>'
    for i in range(0,H,9): s+=f'<line x1="0" y1="{i}" x2="{W}" y2="{i+random.randint(-2,2)}" stroke="{shade(c,.95)}" stroke-width="2"/>'
    if kind=='emb':
        for (x,y) in [(250,300),(700,420),(420,700),(800,900),(200,1000)]:
            for k in range(8): a=k*.785; s+=f'<ellipse cx="{x+math.cos(a)*48}" cy="{y+math.sin(a)*48}" rx="34" ry="14" transform="rotate({k*45} {x+math.cos(a)*48} {y+math.sin(a)*48})" fill="{accent}"/>'
            s+=f'<circle cx="{x}" cy="{y}" r="22" fill="{shade(accent,.85)}"/>'
    elif kind=='print':
        for y in range(120,H,220):
            for x in range(80,W,160): s+=f'<g transform="translate({x},{y})"><path d="M0,-40 L35,0 L0,40 L-35,0 Z" fill="none" stroke="{accent}" stroke-width="8"/><circle r="10" fill="{accent}"/></g>'
    elif kind=='stitch':
        for x in range(160,W,240): s+=f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="{accent}" stroke-width="6" stroke-dasharray="26 18"/>'
        s+=''.join(f'<circle cx="{500}" cy="{220+i*230}" r="30" fill="{accent}"/><circle cx="{500}" cy="{220+i*230}" r="30" fill="url(#lg)"/>' for i in range(5))
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'+wrap('','none')[wrap('','none').find('<defs>'):wrap('','none').find('</defs>')+7]+s+'</svg>'
G={
 'w1':(wrap(kurta(500,210,330,720,'#f3c4a6',emb='#fbf1e6')+'<g opacity=".95">'+''.join([])+'</g>'), detail('#f3c4a6','#fbf1e6','emb')),
 'w2':(wrap(kurta(500,190,330,800,'#f6efe4',border='#c86a3a')), detail('#f6efe4','#c86a3a','print')),
 'w3':(wrap(dupatta('#e6d3bc','#e9a07c')), detail('#e6d3bc','#e9a07c','emb')),
 'w4':(wrap(trousers(500,170,380,900,'#f4ece0',wide=True)), detail('#f4ece0','#d9c7b0','stitch')),
 'w5':(wrap(kurta(330,230,250,560,'#d9c3a5',collar='band',sleeve=.8)+trousers(700,260,230,760,'#d9c3a5')), detail('#d9c3a5','#b99d7a','stitch')),
 'm1':(wrap(kurta(500,210,360,780,'#f5efe6',collar='band')), detail('#f5efe6','#e2d6c4','stitch')),
 'm2':(wrap(kurta(500,210,360,700,'#d8c2a2',collar='band')), detail('#d8c2a2','#bfa47f','stitch')),
 'm3':(wrap(waistcoat('#4a3b33')), detail('#4a3b33','#6b5a4e','stitch')),
 'm4':(wrap(chappal('#b07447')), detail('#b07447','#f3e6da','stitch')),
}
import os; os.makedirs('garm',exist_ok=True)
for k,(a,b) in G.items():
    open(f'garm/p-{k}-1.svg','w').write(a); open(f'garm/p-{k}-2.svg','w').write(b)
print('ok')
