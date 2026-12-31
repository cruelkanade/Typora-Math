from pathlib import Path
import os,sys,shutil,re,tempfile
root=Path(__file__).resolve().parent
js='typora-math.js'
tag=b'<script src="./typora-math.js" defer="defer"></script>'
def atomic(p,b):
 with tempfile.NamedTemporaryFile(dir=p.parent,delete=False) as t:
  t.write(b)
 q=Path(t.name)
 try:
  if p.exists():shutil.copymode(p,q)
  else:q.chmod(0o644)
  os.replace(q,p)
 finally:q.unlink(missing_ok=True)
known=['fbccf287aa72775a23748dd1fb6258f690632222cccec472f086ab1927aad5de', 'fcb51ff41c4eb091a9ba057b3a9eecf63f044bf240841c847a6f291a6ea305b5', 'ae43e75c7c7fb3901e659d9e0f5d91fcf312a119c04a55f9d6c2d15bfa37d989']
import hashlib,argparse

def patch(d,undo=False):
 p=d/'window.html';z=d/js
 if p.is_symlink() or z.is_symlink():raise ValueError('Symlink: stopped')
 b=p.read_bytes(); code=(root/js).read_bytes()
 if z.exists() and hashlib.sha256(z.read_bytes().replace(b'\r\n',b'\n')).hexdigest() not in known:raise ValueError('Unknown JS. Stopped.')
 if undo:
  if b.count(tag)==1:atomic(p,b.replace(tag,b'',1))
  if z.exists() and tag in b:z.unlink()
  print('Menu removed. CSS managed separately.');return
 if z.exists() and z.read_bytes()!=code and tag in b:
  old=d/'typora-math.js.pre013'
  if not old.exists():shutil.copy2(z,old)
 if tag not in b:
  matches=list(re.finditer(rb'<script src="\./(?:appsrc|app)/window/frame\.js" defer="defer"></script>',b))
  if len(matches)!=1 or b'typora-math.js' in b:raise ValueError('Unknown Typora layout. No changes.')
  pos=matches[0].end()
  backup=d/'window.html.typora-math.bak'
  if not backup.exists():
   with backup.open('xb') as f:f.write(b)
  atomic(z,code);atomic(p,b[:pos]+tag+b[pos:])
 elif not z.exists() or z.read_bytes()!=code:atomic(z,code)
 print('Menu installed:',d)
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('resources',type=Path)
 parser.add_argument('--remove',action='store_true')
 args=parser.parse_args()
 patch(args.resources,args.remove)
