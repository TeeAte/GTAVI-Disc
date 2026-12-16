from pathlib import Path
import json,base64,subprocess
a={}
for p in sorted(Path('assets').glob('*')):
 if p.suffix not in ['.jpg','.svg']:continue
 b=p.read_bytes()
 if p.suffix=='.jpg':
  w,h=map(int,subprocess.check_output(['identify','-ping','-format','%w %h',str(p)]).split())
  mime='jpeg'
 else:
  w,h={'uhd':(191,66),'esrb':(48,72),'rock':(216,198.8),'gta':(251.354,194.956)}.get(p.stem,(24,24))
  mime='svg+xml'
 a[p.stem]=dict(src='data:image/'+mime+';base64,'+base64.b64encode(b).decode(),ratio=h/w,px=w if mime=='jpeg' else 0)
Path('src/assets.js').write_text('const assets='+json.dumps(a))

presets=[json.loads(P.read_text()) for P in sorted(Path('designs').glob('A*.json'),key=lambda path: ['A','A-Robbery','A-Beach'].index(path.stem))]
with Path('src/assets.js').open('a') as out:
 out.write(';\nconst presets='+json.dumps(presets,ensure_ascii=False))
