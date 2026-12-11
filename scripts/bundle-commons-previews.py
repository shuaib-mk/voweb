"""Package compact previews from downloaded, licensed Commons artwork."""
import concurrent.futures
import json
import pathlib
import subprocess

art = json.loads(pathlib.Path('src/commons-art.json').read_text())
output = pathlib.Path('public/previews')
output.mkdir(parents=True, exist_ok=True)

def make(asset):
    source = pathlib.Path('public' + asset['url'])
    destination = output / source.name
    if destination.exists() and destination.stat().st_size > 100:
        return None
    if not source.exists():
        return (asset['id'], 'source file missing')
    temp = destination.with_name(destination.stem + '.tmp' + destination.suffix)
    result = subprocess.run([
        'magick', str(source), '-auto-orient', '-resize', '320x440>',
        '-strip', '-quality', '82', str(temp),
    ], capture_output=True, text=True)
    if result.returncode or not temp.exists() or temp.stat().st_size < 100:
        temp.unlink(missing_ok=True)
        return (asset['id'], result.stderr.strip()[:120] or 'invalid preview')
    temp.replace(destination)
    return None

with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    failures = [failure for failure in pool.map(make, art) if failure]
print(f'Packaged {len(art) - len(failures)} of {len(art)} previews.')
if failures:
    print(failures[:20])
    raise SystemExit(1)
