"""BARROS public presentation v1. Inspect HTML and bytes without executing JavaScript."""
from html.parser import HTMLParser
import hashlib,json,sys,subprocess,struct
from pathlib import Path
from urllib.parse import urlsplit,urljoin

def require(ok,reason):
    if not ok: raise ValueError(reason)

class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.values={};self.closed=False
    def handle_endtag(self,name):
        if name=='head': self.closed=True
    def handle_starttag(self,name,attrs):
        if self.closed:return
        d=dict(attrs)
        if name=='meta':key=d.get('property') or d.get('name',''); value=d.get('content','')
        elif name=='link': key=d.get('rel',''); value=d.get('href','')
        else:return
        if key.startswith(('og:','twitter:')) or key in ('canonical','manifest','icon','apple-touch-icon','theme-color','application-name','apple-mobile-web-app-title'):
            require(key not in self.values and value.strip(),'duplicate or empty '+key)
            self.values[key]=value

def size(b):
    if b.startswith(b'\x89PNG\r\n\x1a\n') and b[12:16]==b'IHDR':return struct.unpack('>II',b[16:24])
    if b.startswith(b'\xff\xd8'):
        n=2
        while n+9<len(b) and b[n]==255:
            if b[n+1] in (192,193,194):return struct.unpack('>HH',b[n+5:n+9])[::-1]
            n+=2+int.from_bytes(b[n+2:n+4],'big')
    raise ValueError('unrecognized image')

def live(url):
    # No cookies, browser cache, redirects to sign-in, or client rendering.
    r=subprocess.check_output(['curl','--proto','=https','--retry','2','--max-time','65','--fail','-sS','-H','Cache-Control: no-cache','-w','%{http_code}',url])
    require(r[-3:]==b'200','HTTP response '+url)
    return r[:-3]

def verify(url,root=None,fetch=None,entry=None):
    base=urlsplit(url);require(base.scheme=='https' and base.hostname,'public HTTPS URL required')
    seen={};hashes={}
    def get(ref):
        u=urlsplit(ref)
        require(u.scheme=='https' and u.netloc==base.netloc and '..' not in u.path and '%' not in u.path and not u.fragment,'unexpected asset origin or path '+ref)
        if ref in seen:return seen[ref]
        key=u.path.lstrip('/') or 'index.html'
        local=(Path(root)/key).read_bytes() if root else None
        data=fetch(ref) if fetch else local
        require(data,'missing file '+key)
        if key.endswith('.html') and local:
            # The host may add comments. Compare initial metadata separately.
            a=Head();a.feed(data.decode()); b=Head();b.feed(local.decode())
            require(a.values==b.values,'published head differs')
        elif local:require(local==data,'unexpected bytes '+key)
        seen[ref]=data;hashes[key]=hashlib.sha256(data).hexdigest()
        return data
    h=Head();h.feed(get(entry or url).decode());v=h.values
    for key in ('og:title og:description og:image og:image:alt og:type og:url og:site_name og:image:width og:image:height twitter:title twitter:description twitter:image twitter:image:alt twitter:card canonical manifest icon apple-touch-icon theme-color application-name apple-mobile-web-app-title').split():
        require(v.get(key),'missing '+key)
    require(v['canonical']==url==v['og:url'] and v['og:type']=='website','canonical')
    require(v['twitter:card']=='summary_large_image','card type')
    for x in ['title','description','image','image:alt']:require(v['twitter:'+x]==v['og:'+x],x)
    require((v['og:image:width'],v['og:image:height'])==('1200','630') and size(get(v['og:image']))==(1200,630),'card dimensions')
    def png(src,n):
        b=get(src);require(b.startswith(b'\x89PNG') and size(b)==(n,n),'icon dimensions '+src)
    png(v['icon'],32);png(v['apple-touch-icon'],180)
    man=json.loads(get(v['manifest']))
    require(man['name'] and man['short_name']==v['apple-mobile-web-app-title'] and man['theme_color']==v['theme-color'] and man['background_color'],'manifest identity')
    require(man['scope']=='/' and man['display'] in ('standalone','fullscreen') and man['id']=='/' and urljoin(v['manifest'],man['start_url'])==url,'launch target')
    get(url)
    for n,purpose in [(192,'any'),(512,'any'),(512,'maskable')]:
        matches=[i for i in man['icons'] if i.get('sizes')==f'{n}x{n}' and purpose in i.get('purpose','any').split() and i['type']=='image/png']
        require(matches,'missing '+purpose)
        for i in matches:png(i['src'],n)
    return dict(name=man['name'],canonical=url,card=v['og:image'],icon=v['apple-touch-icon'],sha256=hashes)

if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('url');p.add_argument('--dist');p.add_argument('--live',action='store_true');p.add_argument('--entry')
    a=p.parse_args();print(json.dumps(verify(a.url,a.dist,live if a.live else None,a.entry),indent=2))
