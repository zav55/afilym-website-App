import sys,glob,os
for f in sorted(glob.glob(sys.argv[1]+'/*.txt')):
    lines=open(f,errors='ignore').read().splitlines()
    groups=[];cur=None;lastua=False
    for l in lines:
        l=l.split('#')[0].strip()
        if not l or ':' not in l: continue
        k,v=l.split(':',1);k=k.strip().lower();v=v.strip()
        if k=='user-agent':
            if not lastua: cur={'ua':[],'r':[]};groups.append(cur)
            cur['ua'].append(v);lastua=True
        else:
            lastua=False
            if cur and k in('allow','disallow'): cur['r'].append((k,v))
    star=[g for g in groups if '*' in g['ua']]
    rules=[r for g in star for r in g['r']]
    dis=[v for k,v in rules if k=='disallow']; al=[v for k,v in rules if k=='allow']
    uas=sorted({u for g in groups for u in g['ua']})
    print('===',os.path.basename(f),'groups',len(groups),'disallow*',len(dis),'allow*',len(al))
    print(' UAs:',', '.join(uas[:30]))
    print(' DIS:',' '.join(dis[:45]))
    print(' ALLOW:',' '.join(al[:15]))
