import json,re
pages={'nike-home-desktop.json':'https://www.nike.com/','nike-running-story-desktop.json':'https://www.nike.com/running',
'nike-product-pegasus-desktop.json':'https://www.nike.com/t/pegasus-42-mens-road-running-shoes-S1bYkOza/IB1873-001',
'on-home-desktop.json':'https://www.on.com/en-us/','on-product-cloud6-desktop.json':'https://www.on.com/en-us/products/cloud-6-m-3mf1007/mens/black-white-shoes-3MF10070299',
'on-mens-shoes-desktop.json':'https://www.on.com/en-us/shop/mens/shoes'}
seen={};out=[]
for f,pg in pages.items():
  for u in json.load(open(f))['imgs']:
    m=re.search(r'static\.nike\.com/a/images/.*?/([0-9a-f-]{36}|[a-z0-9]{20})/([^/?]+\.(?:jpg|png|jpeg))$',u)
    if m:
      key=m.group(1)
      if key in seen: continue
      if 'w_144' in u or 't_PDP_144' in u: continue
      if 'fl_layer_apply' in u or 't_PDP' in u or 't_web_pw' in u:
        if 'mens-shoes' in f: continue
        big=f'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/{key}/{m.group(2)}'
      else:
        big=f'https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/w_1600,c_limit/{key}/{m.group(2)}'
      seen[key]=1;out.append((big,pg));continue
    m=re.search(r'(https://images\.ctfassets\.net/[^?]+)',u)
    if m:
      key=m.group(1)
      if key in seen: continue
      seen[key]=1;out.append((key+'?w=1600&fm=jpg&q=85',pg))
json.dump(out,open('cands.json','w'),indent=0);print(len(out))
for o in out: print(o[1][-25:], o[0][:150])
