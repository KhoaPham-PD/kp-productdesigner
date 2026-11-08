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

# The source's Italian language link opens a separate local document.
html = html.replace('href="/"', 'href="/it.html"')
(ROOT / 'index.html').write_text(html)
result = subprocess.run(['curl', '-fLsS', '--retry', '2', '--connect-timeout', '15', '--max-time', '90', 'https://davidecarusio.it/', '-o', '/tmp/davide-it.html'], capture_output=True)
if result.returncode == 0:
    italian = Path('/tmp/davide-it.html').read_text()
    # Both languages share the source site assets and runtime.
    italian = re.sub(r'((?:src|href|poster)=\")(images/|css/|js/)', r'\1/\2', italian)
    italian = re.sub(r'(srcset=\")([^\"]+)', lambda m: m[1] + re.sub(r'(?<![/\w])images/', '/images/', m[2]), italian)
    for source in re.findall(r'<script[^>]+src="(https:[^"]+)"', italian):
        local = '/vendor/' + urlparse(source).path.rsplit('/', 1)[-1]
        if (ROOT / 'public' / local.lstrip('/')).exists():
            italian = italian.replace(source, local)
    for url in videos:
        name = unquote(urlparse(url).path.rsplit('/', 1)[-1]).replace(' ', '-')
        if (ROOT / 'public/videos' / name).exists():
            italian = italian.replace(url, '/videos/' + name)
    scene = re.search(r'https://cdn\.prod\.website-files\.com/[^"\s<>]+\.json\.txt', italian)
    if scene:
        italian = italian.replace(scene[0], '/vendor/' + scene[0].rsplit('/', 1)[-1])
    italian = italian.replace('href="/"', 'href="/it.html"')
    (ROOT / 'public/it.html').write_text(italian)
    print('OK Italian language page', flush=True)
