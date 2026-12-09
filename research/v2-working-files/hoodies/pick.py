import json,sys,os,urllib.request
fog=['essentials-classic-raglan-hoodie-rw01623-washed-vintage-black','essentials-classic-raglan-hoodie-rw01623-washed-clay','essentials-classic-slouchy-sweatpant-rw01621-pyrite-heather','essentials-signature-lounge-half-zip-hoodie-rw01437-night-sea','essentials-classic-raglan-hoodie-rw01616-vintage-black','essentials-sports-lakers-90s-relaxed-crewneck-rw01647-black','essentials-slouchy-90s-hoodie-rw01677-mineral-washed-vintage-black','essentials-moto-sweatpant-rw01675-mineral-washed-vintage-black','mainline-heavy-fleece-half-zip-hoodie-rw00418-tarmac','mainline-wide-leg-sweatpants-rw01016-black','mainline-hand-written-hoodie-rw01370-army-green','mainline-flight-hoodie-rw01371-black','mlb-1-4-zip-classic-fit-rw01953-oatmeal-heather','essentials-classic-raglan-hi-crewneck-rw01620-night-sea']
stu=['118634-fleece-zip-hoodie-red','118631-bonded-jersey-zip-hoodie-bone','1140406-hooded-utility-pullover-khaki','1925001-basic-stussy-hoodie-pine','1915214-stock-link-crew-ash-heather','1975221-camo-block-sport-zip-hoodie-sage-camo','118631-bonded-jersey-zip-hoodie-black','1110396-moleskin-hooded-overshirt-black','116812-fleece-pant-grey-heather','116811-varsity-fleece-pant-washed-black']
out=[]
for n,hs,base in [('fog',fog,'https://fearofgod.com'),('stu',stu,'https://eu.stussy.com')]:
  d={x['handle']:x for x in json.load(open(n+'.json'))}
  for h in hs:
    if h not in d: print('missing',h); continue
    for i,im in enumerate(d[h]['images']):
      out.append(dict(site=n,handle=h,page=f"{base}/products/{h}",idx=i,src=im['src'],w=im['width'],h=im['height']))
json.dump(out,open('cands.json','w'),indent=0); print(len(out))
