import urllib.request
import re

urls = [
    'https://www.instagram.com/p/DXPFlL9E-OZ/',
    'https://www.instagram.com/p/DX_2OE4zWIS/',
    'https://www.instagram.com/p/DLoz7Qnvwmn/',
    'https://www.instagram.com/p/DLuakQpPrEi/',
    'https://www.instagram.com/p/DLzMAIXz356/',
    'https://www.instagram.com/p/DL2XpZQvzme/',
    'https://www.instagram.com/p/DL7OwAzzY00/',
    'https://www.instagram.com/p/DMcuzIxTPk8/',
    'https://www.instagram.com/p/DVbLVYwj7Hd/',
    'https://www.instagram.com/p/DSILvFdj2ht/',
    'https://www.instagram.com/p/DSrWnScj8PZ/'
]

for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        title = re.search(r'<title>(.*?)</title>', html)
        print(f"{u} => {title.group(1) if title else 'No title'}")
    except Exception as e:
        print(f"{u} => ERROR: {e}")
