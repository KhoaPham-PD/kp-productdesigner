from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlparse, unquote
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / 'index.html').read_text()
videos = sorted(set(re.findall(r'https://pub-[^\s"\'<>]+\.mp4', html)))

def fetch_video(url):
    name = unquote(urlparse(url).path.rsplit('/', 1)[-1]).replace(' ', '-')
    dest = ROOT / 'public/videos' / name
    dest.parent.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(['curl', '-fLsS', '--retry', '2', '--connect-timeout', '15', '--max-time', '180', url, '-o', str(dest)], capture_output=True, text=True)
    print(('OK ' if r.returncode == 0 else 'FAILED ') + name, flush=True)
    return url, '/videos/' + name, r.returncode

with ThreadPoolExecutor(max_workers=5) as pool:
    for url, local, code in pool.map(fetch_video, videos):
        if code == 0:
            html = html.replace(url, local)

(ROOT / 'index.html').write_text(html)
