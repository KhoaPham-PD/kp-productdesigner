"""Refresh the local, self-contained copy of the supplied portfolio reference."""
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, unquote
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://davidecarusio.it/'
PUBLIC = ROOT / 'public'

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ('src', 'poster'):
            value = attrs.get(key, '')
            if value and not value.startswith(('http', 'data:', '#')):
                self.urls.add(urljoin(ORIGIN, value))
        if tag == 'link' and attrs.get('rel') != 'alternate':
            value = attrs.get('href', '')
            if value and not value.startswith(('http', 'data:', '#')):
                self.urls.add(urljoin(ORIGIN, value))
        for item in attrs.get('srcset', '').split(','):
            if item.strip():
                self.urls.add(urljoin(ORIGIN, item.strip().split()[0]))

def download(url):
    path = PUBLIC / unquote(urlparse(url).path).lstrip('/')
    path.parent.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(['curl', '-fLsS', '--retry', '2', '--connect-timeout', '15', '--max-time', '90', url, '-o', str(path)], capture_output=True, text=True)
    if result.returncode:
        return url, False, result.stderr[-200:]
    return url, True, str(path.relative_to(ROOT))

def main():
    html = Path('/tmp/davide-apex.html').read_text()
    # Absolute asset URLs work on both / and /en without redirecting to the source.
    html = re.sub(r'((?:src|href|poster)=\")(images/|css/|js/)', r'\1/\2', html)
    html = re.sub(r'(srcset=\")([^\"]+)', lambda m: m[1] + re.sub(r'(?<![/\w])images/', '/images/', m[2]), html)
    html = html.replace('lang="it"', 'lang="en"', 1)
    html = re.sub(r"<a class='english-button w-button' href='/'>IT</a>", '', html)
    html = re.sub(r'<link[^>]*hreflang="(?:it|x-default)"[^>]*>', '', html)
    (ROOT / 'index.html').write_text(html)
    parser = Assets()
    parser.feed(html)
    urls = parser.urls
    css = Path('/tmp/davide.css').read_text()
    for value in re.findall(r'url\([\"\']?([^\)\"\']+)', css):
        if not value.startswith('data:'):
            urls.add(urljoin(ORIGIN + 'css/davidecarusio-it-v3.webflow.css', value))
    failures = []
    with ThreadPoolExecutor(max_workers=8) as pool:
        for url, ok, detail in pool.map(download, sorted(urls)):
            print(('OK ' if ok else 'FAILED ') + detail, flush=True)
            if not ok:
                failures.append(url)
    (ROOT / 'mirror-report.json').write_text(__import__('json').dumps({'source': ORIGIN + 'en', 'assets': len(urls), 'failed': failures}, indent=2))
    print(f'Assets: {len(urls)}, failed: {len(failures)}', flush=True)

if __name__ == '__main__':
    main()
