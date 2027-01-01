"""Compila la carpeta publicable desde el paquete estático verificado."""
from pathlib import Path
import datetime, hashlib, json, os, re, shutil, sys, time
ROOT=Path(__file__).resolve().parents[1]
OPEN={'c':1798693200, 'a':1798779600}
def schedule(now):
 return {key:now>=gate for key,gate in OPEN.items()}
def verify():
 assert OPEN=={code:int(datetime.datetime.fromisoformat(date+'T00:00:00-05:00').timestamp()) for code,date in [('c','2026-12-31'),('a','2027-01-01')]}
 for t,result in [(OPEN['c']-1,(False,False)),(OPEN['c'],(True,False)),(OPEN['a']-1,(True,False)),(OPEN['a'],(True,True))]:
  assert tuple(schedule(t).values())==result
 files=json.loads((ROOT/'.github/archivos.json').read_bytes())
 assert set(['index.html','fecha.json','sellos.json','datos/c.bin','datos/a.bin','arte/amor.mp3']).issubset(files)
 assert 'datos/f.bin' not in files
 assert 'id="secret"' not in (ROOT/'index.html').read_text()
 assert 'openPreview' not in (ROOT/'arte/historia.js').read_text()
 assert sum((ROOT/f).stat().st_size for f in files)<300_000_000
 for name,digest in files.items():
  p=ROOT/name
  assert p.resolve().is_relative_to(ROOT) and not p.is_symlink() and p.is_file()
  assert p.stat().st_size < 24*1024*1024
  assert re.fullmatch(r'(index.html|robots.txt|fecha.json|sellos.json|.nojekyll|arte/amor\.mp3|arte/[\w.-]+\.(js|css|webp|woff2|txt)|datos/[a-f0-9m]+\.bin)',name)
  assert hashlib.sha256(p.read_bytes()).hexdigest()==digest, 'Falta un archivo o cambió su contenido'
 assert not any(json.loads((ROOT/'fecha.json').read_bytes()).values())
 assert 'window.__local=' not in (ROOT/'index.html').read_text()
 for match in re.findall(r'(?:href|src)="\./([^"]+)"',(ROOT/'index.html').read_text()):assert match.partition("?")[0] in files
 for path in (ROOT/'arte').glob('*.css'):
  for match in re.findall(r'url\(\.\./([^)]+)\)',path.read_text()):assert match.partition("?")[0] in files
 return files
def validate(secret):
 try:
  codes=json.loads(secret)
  assert set(codes)=={'c','a'}
  signs=json.loads((ROOT/'sellos.json').read_bytes())
  for key in codes:
   assert re.fullmatch(r'[a-zA-Z0-9_-]{80}',codes[key])
   assert hashlib.sha256(codes[key].encode()).hexdigest()==signs[key]
  return codes
 except Exception:
  raise SystemExit('Configura APERTURA_DIRECTA con el valor completo del paquete correspondiente.') from None
def prepare():
 files=verify()
 if '--check' in sys.argv:return
 codes=validate(os.environ.pop('APERTURA_DIRECTA',''))
 dest=ROOT/'_site'
 if dest.exists():shutil.rmtree(dest)
 for f in files:
  (dest/f).parent.mkdir(parents=True,exist_ok=True)
  shutil.copyfile(ROOT/f,dest/f)
 # Ambas fechas ya pasaron. Impedir que una nueva publicación vuelva a bloquear un capítulo.
 if not all(schedule(time.time()).values()):
  raise SystemExit('Aún no se ha alcanzado la fecha de apertura de ambos capítulos.')
 output=dest/'fecha.json'
 output.write_text(json.dumps(codes,separators=(',',':')))
 if validate(output.read_text())!=codes:
  raise SystemExit('Publicación incompleta.')
 print('Sitio verificado. Los dos capítulos están disponibles.')
if __name__=='__main__':prepare()

