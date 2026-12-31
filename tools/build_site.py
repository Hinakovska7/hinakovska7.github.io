#!/usr/bin/env python3
"""公開用ディレクトリを作り、環境変数 CONTACT_EMAIL をマスクして contact.js に埋め込む。

アドレスはログに出力しない。"""
import os
import re
import secrets
import shutil
import sys

# 公開するもの（README や tools は含めない）
ITEMS = [
    'index.html', '404.html', 'favicon.ico', 'icon-192.png', 'apple-touch-icon.png',
    'robots.txt', 'sitemap.xml', 'assets', 'contact', 'en', 'links', 'news', 'notes', 'publications',
]


def main(out):
    email = os.environ.get('CONTACT_EMAIL', '').strip()
    if not re.fullmatch(r'[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', email):
        sys.exit('CONTACT_EMAIL is missing or not a valid address (check the repository secret).')

    os.makedirs(out)
    for item in ITEMS:
        if os.path.isdir(item):
            shutil.copytree(item, os.path.join(out, item))
        else:
            shutil.copy(item, out)

    key = [secrets.randbelow(255) + 1 for _ in range(7)]
    user, host = email.split('@')

    def array(values):
        return '[' + ', '.join('0x%02x' % v for v in values) + ']'

    def mask(text):
        return array(ord(c) ^ key[i % len(key)] for i, c in enumerate(text))

    path = os.path.join(out, 'assets', 'js', 'contact.js')
    with open(path, encoding='utf-8') as f:
        js = f.read()
    for name, value in (('KEY', array(key)), ('USER', mask(user)), ('HOST', mask(host))):
        marker = 'var %s = [];' % name
        if js.count(marker) != 1:
            sys.exit('contact.js: placeholder for %s not found' % name)
        js = js.replace(marker, 'var %s = %s;' % (name, value))
    with open(path, 'w', encoding='utf-8') as f:
        f.write(js)
    print('built', out)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '_site')
