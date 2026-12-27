#!/usr/bin/env python3
"""Запуск один раз из папки сайта: python3 set-domain.py https://ваш-домен.uz"""
import sys, glob, re
d = sys.argv[1].rstrip('/')
urls = []
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf-8').read()
    if 'noindex' in s:
        continue
    u = d + '/' + ('' if f == 'index.html' else f)
    urls.append(u)
    s = re.sub(r'\s*<(link rel="canonical"|meta property="og:(url|image)")[^>]*>', '', s)
    s = s.replace('</head>', f'  <link rel="canonical" href="{u}">\n  <meta property="og:url" content="{u}">\n  <meta property="og:image" content="{d}/images/logo.png">\n</head>', 1)
    open(f, 'w', encoding='utf-8').write(s)
open('sitemap.xml', 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {d}/sitemap.xml\n')
print('Готово:', len(urls), 'страниц')
