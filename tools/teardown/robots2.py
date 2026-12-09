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
            cur['ua'].append(v.lower());lastua=True
        else:
            lastua=False
            if cur and k in('allow','disallow'): cur['r'].append((k,v))
    out=[]
    for ua in ['claude-user','claudebot','claude-searchbot','anthropic-ai','claude-web']:
        g=[x for x in groups if ua in x['ua']]
        if g: out.append(ua+': '+'; '.join(f'{k} {v}' for x in g for k,v in x['r'][:6]))
    print('===',os.path.basename(f)); print('  '+('\n  '.join(out) if out else '(no Claude-specific group -> * rules apply)'))
