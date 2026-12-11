import json,subprocess,pathlib,concurrent.futures,re,hashlib
root=pathlib.Path('public');data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {photos,pexelsPhotos,fontNames} from './src/library.js';console.log(JSON.stringify({photos:[...photos,...pexelsPhotos],fonts:fontNames}));"]))
def get(url):
 result=subprocess.run(['curl','-f','-s','-L','--max-time','30',url],capture_output=True)
 return result.stdout if result.returncode==0 else None
def picture(p):
 b=get(p.get('originalUrl',p['url']))
 if b:(root/'photos'/f"{p['id']}.jpg").write_bytes(b)
 return (p['id'],bool(b))
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 for name,ok in pool.map(picture,data['photos']):print(name,ok,flush=True)
def font(name):
 slug=name.lower().replace(' ','-');url='https://fonts.googleapis.com/css2?family='+name.replace(' ','+')+':wght@400;500;600;700&display=swap'
 css=get(url)
 if not css:
  css=get('https://fonts.googleapis.com/css2?family='+name.replace(' ','+')+'&display=swap')
 if not css:return (name,False)
 css=css.decode()
 for url in set(re.findall(r'url\((https://[^)]+)\)',css)):
  file=hashlib.sha256(url.encode()).hexdigest()[:16]+'.woff2';b=get(url)
  if b:(root/'fonts'/file).write_bytes(b);css=css.replace(url,'/fonts/'+file)
 (root/'fonts'/f'{slug}.css').write_text(css)
 return (name,True)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 for name,ok in pool.map(font,data['fonts']):print(name,ok,flush=True)
