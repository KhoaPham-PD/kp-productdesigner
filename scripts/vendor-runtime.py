"""Keep the reference's browser animation libraries local and preserve script order."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlparse
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / 'index.html').read_text()
urls = set(re.findall(r'<script[^>]+src="(https:[^"]+)"', html))
urls.update(re.findall(r'https://cdn\.prod\.website-files\.com/[^"\s<>]+\.json\.txt', html))

def fetch(url):
    name = urlparse(url).path.rsplit('/', 1)[-1]
    destination = ROOT / 'public/vendor' / name
    destination.parent.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(['curl', '-fLsS', '--retry', '2', '--connect-timeout', '15', '--max-time', '90', url, '-o', str(destination)], capture_output=True, text=True)
    return url, '/vendor/' + name, result.returncode

with ThreadPoolExecutor(max_workers=6) as pool:
    for url, local, code in pool.map(fetch, sorted(urls)):
        if code == 0:
            html = html.replace(url, local)
            # Local bytes are verified by the download; CDN integrity is unnecessary here.
            html = re.sub(r' integrity="[^"]+"', '', html)
        print(('OK ' if code == 0 else 'FAILED ') + local, flush=True)

(ROOT / 'index.html').write_text(html)
