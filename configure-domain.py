"""Set the final public domain in an extracted MR MAHIR website package.
Usage: python configure-domain.py https://your-domain.example
"""
from pathlib import Path
from urllib.parse import urlsplit
import re, sys

if len(sys.argv) != 2:
 raise SystemExit('Usage: python configure-domain.py https://your-domain.example')
origin = sys.argv[1].rstrip('/')
u = urlsplit(origin)
if u.scheme != 'https' or not u.hostname or u.path not in ('', '/') or u.query or u.fragment or u.username:
 raise SystemExit('Enter the confirmed HTTPS domain without a path, query or credentials.')
root = Path(__file__).resolve().parent
if (root/'dist'/'index.html').exists(): root = root/'dist'
index = (root/'index.html').read_text(encoding='utf-8')
old = re.search(r'<link rel="canonical" href="(https://[^/]+)', index)
if not old: raise SystemExit('Could not locate the existing canonical origin.')
old = old.group(1)
for p in list(root.glob('*.html'))+[root/'sitemap.xml', root/'robots.txt']:
 p.write_text(p.read_text(encoding='utf-8').replace(old, origin), encoding='utf-8')
config=root/'site-config.js'
text=config.read_text(encoding='utf-8')
text=re.sub(r"publicOrigin: '[^']*'",f"publicOrigin: '{origin}'",text)
config.write_text(text,encoding='utf-8')
print(f'Updated canonical links, social metadata, structured data, sitemap and robots.txt to {origin}')
print('Upload all website files to your chosen public static host and connect the same domain.')
